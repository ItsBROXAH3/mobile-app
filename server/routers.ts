import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // PriceCheck API Routes
  products: router({
    search: publicProcedure
      .input(
        z.object({
          q: z.string().min(1).max(255),
          category: z.string().optional(),
          page: z.number().default(1),
          limit: z.number().default(20),
        })
      )
      .query(async ({ input }) => {
        // Mock implementation
        return {
          items: [
            {
              id: "1",
              name: "iPhone 15 Pro",
              brand: "Apple",
              category: "electronics",
              barcode: "194253321234",
              price: 2499,
              stores: 12,
            },
          ],
          total: 1,
          page: input.page,
          hasMore: false,
        };
      }),

    getDetail: publicProcedure
      .input(z.object({ id: z.string() }))
      .query(async ({ input }) => {
        return {
          id: input.id,
          name: "iPhone 15 Pro",
          brand: "Apple",
          category: "electronics",
          barcode: "194253321234",
          description: "Latest Apple smartphone",
          specs: { storage: "256GB", color: "Space Black" },
          images: [],
        };
      }),

    getByBarcode: publicProcedure
      .input(z.object({ barcode: z.string() }))
      .query(async ({ input }) => {
        return {
          id: "1",
          name: "iPhone 15 Pro",
          brand: "Apple",
          barcode: input.barcode,
          category: "electronics",
        };
      }),
  }),

  prices: router({
    getCurrent: publicProcedure
      .input(z.object({ productId: z.string() }))
      .query(async ({ input }) => {
        return [
          {
            store: "Carrefour TN",
            price: 3499,
            currency: "TND",
            lastUpdated: new Date(),
          },
        ];
      }),

    getHistory: publicProcedure
      .input(
        z.object({
          productId: z.string(),
          days: z.number().default(30),
        })
      )
      .query(async ({ input }) => {
        return {
          productId: input.productId,
          history: [
            { date: new Date(), price: 3499, currency: "TND" },
          ],
        };
      }),
  }),

  comparison: router({
    compare: publicProcedure
      .input(
        z.object({
          product1Id: z.string(),
          product2Id: z.string(),
          store1: z.string(),
          store2: z.string(),
        })
      )
      .query(async ({ input }) => {
        return {
          product1: { name: "Product 1", price: 100 },
          product2: { name: "Product 2", price: 150 },
          difference: 50,
          savings: "33%",
        };
      }),
  }),

  currency: router({
    getRates: publicProcedure.query(async () => {
      return {
        TND_EUR: 0.315,
        EUR_TND: 3.175,
        TND_USD: 0.32,
        USD_TND: 3.125,
      };
    }),

    convert: publicProcedure
      .input(
        z.object({
          amount: z.number(),
          from: z.string(),
          to: z.string(),
        })
      )
      .query(async ({ input }) => {
        const rates: Record<string, number> = {
          TND_EUR: 0.315,
          EUR_TND: 3.175,
        };
        const key = `${input.from}_${input.to}`;
        const rate = rates[key] || 1;
        return {
          original: input.amount,
          converted: input.amount * rate,
          rate,
          from: input.from,
          to: input.to,
        };
      }),
  }),

  alerts: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return [
        {
          id: "1",
          userId: ctx.user.id,
          productId: "1",
          targetPrice: 2999,
          countries: ["TN", "FR"],
          active: true,
          createdAt: new Date(),
        },
      ];
    }),

    create: protectedProcedure
      .input(
        z.object({
          productId: z.string(),
          targetPrice: z.number(),
          countries: z.array(z.string()),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return {
          id: "new-alert",
          userId: ctx.user.id,
          productId: input.productId,
          targetPrice: input.targetPrice,
          countries: input.countries,
          active: true,
          createdAt: new Date(),
        };
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.string() }))
      .mutation(async ({ ctx, input }) => {
        return { success: true };
      }),
  }),

  wishlist: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return [
        {
          id: "1",
          userId: ctx.user.id,
          productId: "1",
          addedAt: new Date(),
        },
      ];
    }),

    add: protectedProcedure
      .input(z.object({ productId: z.string() }))
      .mutation(async ({ ctx, input }) => {
        return {
          id: "new-wishlist",
          userId: ctx.user.id,
          productId: input.productId,
          addedAt: new Date(),
        };
      }),

    remove: protectedProcedure
      .input(z.object({ id: z.string() }))
      .mutation(async ({ ctx, input }) => {
        return { success: true };
      }),
  }),

  user: router({
    getProfile: protectedProcedure.query(async ({ ctx }) => {
      return {
        id: ctx.user.id,
        name: ctx.user.name,
        email: ctx.user.email,
        role: ctx.user.role,
        preferences: {
          country: "TN",
          currency: "TND",
          language: "en",
        },
      };
    }),

    updatePreferences: protectedProcedure
      .input(
        z.object({
          country: z.string().optional(),
          currency: z.string().optional(),
          language: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return { success: true, preferences: input };
      }),
  }),
});

export type AppRouter = typeof appRouter;
