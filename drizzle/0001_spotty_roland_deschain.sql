CREATE TABLE `alerts` (
	`id` varchar(36) NOT NULL,
	`userId` int NOT NULL,
	`productId` varchar(36) NOT NULL,
	`targetPrice` int NOT NULL,
	`countries` text NOT NULL,
	`stores` text,
	`active` int NOT NULL DEFAULT 1,
	`lastTriggeredAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `alerts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `countries` (
	`id` varchar(36) NOT NULL,
	`name` varchar(255) NOT NULL,
	`iso2` varchar(2) NOT NULL,
	`currency` varchar(10) NOT NULL,
	`timezone` varchar(64),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `countries_id` PRIMARY KEY(`id`),
	CONSTRAINT `countries_iso2_unique` UNIQUE(`iso2`)
);
--> statement-breakpoint
CREATE TABLE `crowdsourcedPrices` (
	`id` varchar(36) NOT NULL,
	`userId` int NOT NULL,
	`productId` varchar(36) NOT NULL,
	`storeId` varchar(36) NOT NULL,
	`price` int NOT NULL,
	`currency` varchar(10) NOT NULL,
	`inStock` int NOT NULL DEFAULT 1,
	`photoUrl` varchar(512),
	`trustScore` int NOT NULL DEFAULT 50,
	`status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
	`rejectionReason` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `crowdsourcedPrices_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `currencyRates` (
	`id` varchar(36) NOT NULL,
	`base` varchar(10) NOT NULL,
	`quote` varchar(10) NOT NULL,
	`rate` text NOT NULL,
	`source` varchar(64) NOT NULL,
	`collectedAt` timestamp NOT NULL DEFAULT (now()),
	`expiresAt` timestamp NOT NULL,
	CONSTRAINT `currencyRates_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `priceEntries` (
	`id` varchar(36) NOT NULL,
	`productId` varchar(36) NOT NULL,
	`storeId` varchar(36) NOT NULL,
	`countryId` varchar(36) NOT NULL,
	`price` int NOT NULL,
	`currency` varchar(10) NOT NULL,
	`inStock` int NOT NULL DEFAULT 1,
	`deliveryFee` int,
	`warranty` varchar(255),
	`promoLabel` varchar(255),
	`collectedAt` timestamp NOT NULL DEFAULT (now()),
	`source` enum('scraper','api','user') NOT NULL,
	`qualityScore` int NOT NULL DEFAULT 50,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `priceEntries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `products` (
	`id` varchar(36) NOT NULL,
	`name` varchar(255) NOT NULL,
	`brand` varchar(255),
	`category` varchar(64) NOT NULL,
	`barcode` varchar(64),
	`specs` text,
	`chipsetOrigin` varchar(255),
	`manufactureCountry` varchar(255),
	`assemblyCountry` varchar(255),
	`hsCode` varchar(20),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `products_id` PRIMARY KEY(`id`),
	CONSTRAINT `products_barcode_unique` UNIQUE(`barcode`)
);
--> statement-breakpoint
CREATE TABLE `stores` (
	`id` varchar(36) NOT NULL,
	`name` varchar(255) NOT NULL,
	`countryId` varchar(36) NOT NULL,
	`city` varchar(255),
	`type` enum('online','retail','marketplace') NOT NULL,
	`url` varchar(512),
	`supportsDelivery` int NOT NULL DEFAULT 0,
	`deliveryFeesPolicy` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `stores_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `wishlistItems` (
	`id` varchar(36) NOT NULL,
	`userId` int NOT NULL,
	`productId` varchar(36) NOT NULL,
	`notes` text,
	`addedAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `wishlistItems_id` PRIMARY KEY(`id`)
);
