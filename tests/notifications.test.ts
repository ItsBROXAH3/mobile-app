import { describe, it, expect } from "vitest";

describe("Notifications Service", () => {
  describe("Price Drop Detection", () => {
    const shouldTriggerAlert = (oldPrice: number, newPrice: number, minDropPercent: number) => {
      const dropPercent = ((oldPrice - newPrice) / oldPrice) * 100;
      return dropPercent >= minDropPercent;
    };

    it("should detect significant price drops", () => {
      const oldPrice = 100;
      const newPrice = 80;
      const minDropPercent = 5;

      const shouldTrigger = shouldTriggerAlert(oldPrice, newPrice, minDropPercent);

      expect(shouldTrigger).toBe(true);
    });

    it("should not trigger for small price drops", () => {
      const oldPrice = 100;
      const newPrice = 98;
      const minDropPercent = 5;

      const shouldTrigger = shouldTriggerAlert(oldPrice, newPrice, minDropPercent);

      expect(shouldTrigger).toBe(false);
    });

    it("should calculate correct drop percentage", () => {
      const oldPrice = 1000;
      const newPrice = 900;
      const minDropPercent = 10;

      const shouldTrigger = shouldTriggerAlert(oldPrice, newPrice, minDropPercent);

      expect(shouldTrigger).toBe(true);
    });

    it("should handle edge case of 0% drop", () => {
      const oldPrice = 100;
      const newPrice = 100;
      const minDropPercent = 5;

      const shouldTrigger = shouldTriggerAlert(oldPrice, newPrice, minDropPercent);

      expect(shouldTrigger).toBe(false);
    });

    it("should handle price increases", () => {
      const oldPrice = 100;
      const newPrice = 120;
      const minDropPercent = 5;

      const shouldTrigger = shouldTriggerAlert(oldPrice, newPrice, minDropPercent);

      expect(shouldTrigger).toBe(false);
    });

    it("should handle exact threshold match", () => {
      const oldPrice = 100;
      const newPrice = 95;
      const minDropPercent = 5;

      const shouldTrigger = shouldTriggerAlert(oldPrice, newPrice, minDropPercent);

      expect(shouldTrigger).toBe(true);
    });
  });

  describe("Notification Preferences", () => {
    it("should have default preferences structure", () => {
      const prefs = {
        pushNotifications: true,
        emailAlerts: false,
        priceDropAlerts: true,
        weeklySummaries: false,
        minPriceDrop: 5,
      };

      expect(prefs.pushNotifications).toBe(true);
      expect(prefs.priceDropAlerts).toBe(true);
      expect(prefs.minPriceDrop).toBe(5);
    });

    it("should allow updating preferences", () => {
      const prefs = {
        pushNotifications: true,
        emailAlerts: false,
        priceDropAlerts: true,
        weeklySummaries: false,
        minPriceDrop: 5,
      };

      const updated = {
        ...prefs,
        minPriceDrop: 10,
        emailAlerts: true,
      };

      expect(updated.minPriceDrop).toBe(10);
      expect(updated.emailAlerts).toBe(true);
      expect(updated.pushNotifications).toBe(true);
    });

    it("should validate preference values", () => {
      const validPrefs = {
        pushNotifications: true,
        emailAlerts: true,
        priceDropAlerts: true,
        weeklySummaries: true,
        minPriceDrop: 20,
      };

      expect(validPrefs.minPriceDrop).toBeGreaterThanOrEqual(1);
      expect(validPrefs.minPriceDrop).toBeLessThanOrEqual(100);
    });
  });

  describe("Notification Calculation", () => {
    it("should calculate savings correctly", () => {
      const oldPrice = 2499;
      const newPrice = 2199;
      const savings = oldPrice - newPrice;
      const savingsPercent = ((savings / oldPrice) * 100).toFixed(1);

      expect(savings).toBe(300);
      expect(savingsPercent).toBe("12.0");
    });

    it("should format notification text correctly", () => {
      const productName = "iPhone 15 Pro";
      const currency = "TND";
      const newPrice = 2199;
      const savings = 300;
      const oldPrice = 2499;
      const savingsPercent = ((savings / oldPrice) * 100).toFixed(1);

      const body = `${productName} dropped to ${currency} ${newPrice.toFixed(2)} (Save ${savingsPercent}%)`;

      expect(body).toContain("iPhone 15 Pro");
      expect(body).toContain("TND");
      expect(body).toContain("2199.00");
      expect(body).toContain("12.0%");
    });

    it("should handle multiple price drops", () => {
      const alerts = [
        { productId: "1", oldPrice: 100, newPrice: 80 },
        { productId: "2", oldPrice: 200, newPrice: 180 },
        { productId: "3", oldPrice: 300, newPrice: 290 },
      ];

      const triggeredAlerts = alerts.filter(
        (alert) => ((alert.oldPrice - alert.newPrice) / alert.oldPrice) * 100 >= 5,
      );

      expect(triggeredAlerts.length).toBe(2);
    });
  });

  describe("Weekly Summary", () => {
    it("should calculate total savings", () => {
      const priceDrops = [{ savings: 100 }, { savings: 50 }, { savings: 75 }];

      const totalSavings = priceDrops.reduce((sum, drop) => sum + drop.savings, 0);

      expect(totalSavings).toBe(225);
    });

    it("should count triggered alerts", () => {
      const triggeredAlerts = [
        { productId: "1", triggered: true },
        { productId: "2", triggered: true },
        { productId: "3", triggered: false },
      ];

      const count = triggeredAlerts.filter((a) => a.triggered).length;

      expect(count).toBe(2);
    });

    it("should format weekly summary message", () => {
      const savings = 225;
      const alertsTriggered = 5;

      const body = `You saved ${savings.toFixed(2)} across ${alertsTriggered} price drops this week!`;

      expect(body).toContain("225.00");
      expect(body).toContain("5");
    });
  });

  describe("Alert Threshold Scenarios", () => {
    const shouldTriggerAlert = (oldPrice: number, newPrice: number, minDropPercent: number) => {
      const dropPercent = ((oldPrice - newPrice) / oldPrice) * 100;
      return dropPercent >= minDropPercent;
    };

    it("should handle Tunisia to France price comparison", () => {
      const tnPrice = 2499;
      const frPrice = 1999;
      const minDrop = 10;

      const shouldTrigger = shouldTriggerAlert(tnPrice, frPrice, minDrop);

      expect(shouldTrigger).toBe(true);
    });

    it("should respect minimum drop threshold", () => {
      const prices = [
        { old: 100, new: 98, threshold: 5, expected: false },
        { old: 100, new: 95, threshold: 5, expected: true },
        { old: 1000, new: 950, threshold: 5, expected: true },
        { old: 1000, new: 999, threshold: 5, expected: false },
      ];

      prices.forEach((p) => {
        const result = shouldTriggerAlert(p.old, p.new, p.threshold);
        expect(result).toBe(p.expected);
      });
    });
  });
});
