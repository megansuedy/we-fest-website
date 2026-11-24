CREATE TABLE `page_history` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`status` text NOT NULL,
	`content_needs` text NOT NULL,
	`notes` text NOT NULL,
	`owner` text NOT NULL,
	`updated_at` text NOT NULL,
	`updated_by` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `page_progress` (
	`slug` text PRIMARY KEY NOT NULL,
	`status` text NOT NULL,
	`content_needs` text NOT NULL,
	`notes` text NOT NULL,
	`owner` text NOT NULL,
	`updated_at` text NOT NULL,
	`updated_by` text NOT NULL
);
