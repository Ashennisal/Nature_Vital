-- ============================================================================
-- NATURE VITAL WELLNESS CENTRE KENYA - COMPLETE RELATIONAL DATABASE DUMP
-- Database Engine: MySQL 8.0+ / MariaDB / PostgreSQL Compatible
-- Character Set: utf8mb4 | Collation: utf8mb4_unicode_ci
-- Generated For: Nature Vital Wellness Centre (Reg. No: BN-KDS97JEY)
-- Dr. Simon Kitusawa Holistic Clinic Management System
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `naturevital_db` 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE `naturevital_db`;

-- Set SQL Modes
SET FOREIGN_KEY_CHECKS = 0;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+03:00"; -- East Africa Time (EAT)

-- ============================================================================
-- 1. TABLE: admin_users (System Administrators & Clinical Managers)
-- ============================================================================
DROP TABLE IF EXISTS `admin_users`;
CREATE TABLE `admin_users` (
  `id` VARCHAR(64) NOT NULL,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(100) NOT NULL,
  `role` ENUM('SUPER_ADMIN', 'DOCTOR', 'DISPENSARY_STAFF', 'NUTRITIONIST') NOT NULL DEFAULT 'DOCTOR',
  `status` ENUM('ACTIVE', 'SUSPENDED') NOT NULL DEFAULT 'ACTIVE',
  `last_login` DATETIME NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_admin_username` (`username`),
  INDEX `idx_admin_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Admin User (admin / Admin@NatureVital2026)
INSERT INTO `admin_users` (`id`, `username`, `email`, `password_hash`, `full_name`, `role`, `status`) VALUES
('usr-admin-01', 'admin', 'admin@naturevitalcenter.com', '$2y$10$abcdefghijklmnopqrstuvwxyz1234567890Admin@NatureVital2026', 'Dr. Simon Kitusawa', 'SUPER_ADMIN', 'ACTIVE');


-- ============================================================================
-- 2. TABLE: categories (8 Herbal Health Categories)
-- ============================================================================
DROP TABLE IF EXISTS `categories`;
CREATE TABLE `categories` (
  `id` VARCHAR(64) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `slug` VARCHAR(100) NOT NULL UNIQUE,
  `description` TEXT NULL,
  `image` VARCHAR(255) NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_cat_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Categories
INSERT INTO `categories` (`id`, `name`, `slug`, `description`, `image`, `sort_order`) VALUES
('cat-1', 'Women\'s Health & Fertility', 'womens-health', 'Natural remedies for hormonal balance, fibroids, cysts, and fertility support.', '/images/categories/womens-health.png', 1),
('cat-2', 'Men\'s Health & Vitality', 'mens-health', 'Holistic herbal blends for prostate health, stamina, and male vitality.', '/images/categories/mens-health.png', 2),
('cat-3', 'Cardiovascular & Blood Pressure', 'cardiovascular', 'Supplements for healthy blood flow, heart rhythm, and arterial elasticity.', '/images/categories/cardiovascular.jpg', 3),
('cat-4', 'Diabetes & Blood Sugar Support', 'blood-sugar', 'Herbal extracts to support healthy glucose levels and pancreatic function.', '/images/categories/blood-sugar.png', 4),
('cat-5', 'Nerve & Brain Wellness', 'nerve-brain', 'Nutrients to relieve neuropathic pain, calm anxiety, and boost cognitive clarity.', '/images/categories/nerve-brain.png', 5),
('cat-6', 'Joint, Bone & Pain Relief', 'joints-pain', 'Herbal anti-inflammatory formulations for arthritis, back pain, and cartilage repair.', '/images/categories/joints-pain.jpg', 6),
('cat-7', 'Detox, Gut & Kidney Care', 'detox-gut-kidney', 'Total body cleansing, digestive harmony, and kidney & liver protection.', '/images/categories/detox-gut-kidney.png', 7),
('cat-8', 'Respiratory & Oral Health', 'respiratory-oral', 'Clearing airway passages, lung nourishment, and refreshing oral sprays.', '/images/categories/respiratory-oral.png', 8);


-- ============================================================================
-- 3. TABLE: products (Certified Botanical Remedies & Formulations)
-- ============================================================================
DROP TABLE IF EXISTS `products`;
CREATE TABLE `products` (
  `id` VARCHAR(64) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `slug` VARCHAR(150) NOT NULL UNIQUE,
  `category_id` VARCHAR(64) NOT NULL,
  `category_slug` VARCHAR(100) NOT NULL,
  `subtitle` VARCHAR(255) NULL,
  `description` TEXT NOT NULL,
  `usage_guide` TEXT NOT NULL,
  `price` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  `original_price` DECIMAL(10, 2) NULL,
  `stock_quantity` INT NOT NULL DEFAULT 50,
  `in_stock` TINYINT(1) NOT NULL DEFAULT 1,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `is_bestseller` TINYINT(1) NOT NULL DEFAULT 0,
  `rating` DECIMAL(3, 2) NOT NULL DEFAULT 5.00,
  `review_count` INT NOT NULL DEFAULT 0,
  `image` VARCHAR(255) NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_product_slug` (`slug`),
  INDEX `idx_product_category` (`category_id`),
  INDEX `idx_product_price` (`price`),
  CONSTRAINT `fk_products_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed 16 Products
INSERT INTO `products` (`id`, `name`, `slug`, `category_id`, `category_slug`, `subtitle`, `description`, `usage_guide`, `price`, `original_price`, `stock_quantity`, `in_stock`, `is_featured`, `is_bestseller`, `rating`, `review_count`, `image`) VALUES
('prod-1', 'ClearBalance (Zero Fibroids & Hormonal Balance)', 'clearbalance-zero-fibroids', 'cat-1', 'womens-health', 'Naturally dissolves fibroids, ovarian cysts & balances estrogen', 'ClearBalance is our premier natural formulation designed to address uterine fibroids, ovarian cysts, blocked fallopian tubes, and painful menstrual cycles without invasive surgery. Formulated with synergistic bio-active herbs that restore endocrine balance and reduce pelvic inflammation.', 'Take 2 capsules twice daily with warm water after meals, or as advised by your Nature Vital consultant.', 4500.00, 5200.00, 45, 1, 1, 1, 4.90, 38, '/images/products/clearbalance-zero-fibroids.jpg'),
('prod-2', 'BP Harmony (Healthy Blood Flow)', 'bp-harmony-healthy-blood-flow', 'cat-3', 'cardiovascular', 'Supports normal blood pressure and arterial flexibility', 'BP Harmony combines potent botanical extracts clinically recognized for regulating blood vessel tension, lowering arterial stiffness, and preventing hypertensive spikes. Helps soothe the nervous system and protect cardiac vitality.', 'Take 2 capsules in the morning and 2 in the evening with meals.', 3500.00, 4000.00, 60, 1, 1, 1, 4.80, 29, '/images/products/bp-harmony-healthy-blood-flow.png'),
('prod-3', 'Super Glucoherb (Diabetes Free)', 'super-glucoherb-diabetes-free', 'cat-4', 'blood-sugar', 'Natural blood sugar regulator and insulin sensitizer', 'Super Glucoherb contains active phytocompounds designed to stimulate insulin production from pancreatic beta cells, decrease glucose absorption in the gut, and alleviate diabetic symptoms such as frequent urination, chronic fatigue, and blurred vision.', 'Take 2 capsules twice daily, 30 minutes before main meals.', 4200.00, 4800.00, 40, 1, 1, 1, 4.90, 42, '/images/products/super-glucoherb-diabetes-free.png'),
('prod-4', 'Nerve Flex (Calm Nerves & Neuropathy)', 'nerve-flex-calm-nerves', 'cat-5', 'nerve-brain', 'Relieves numbness, tingling, burning nerve pain & sciatica', 'Nerve Flex is specifically compounded for peripheral neuropathy, sciatic nerve pain, tingling fingers/toes, and spinal nerve compression. It provides essential neuro-protective herbal extracts that soothe inflamed nerve sheaths and promote nerve regeneration.', 'Take 2 capsules twice daily with warm water.', 3800.00, 4300.00, 35, 1, 1, 1, 4.90, 31, '/images/products/nerve-flex-calm-nerves.png'),
('prod-5', 'Mengevity (Man Power & Vitality)', 'mengevity-man-power', 'cat-2', 'mens-health', 'High-potency endurance, testosterone booster & prostate support', 'Mengevity is an exceptional herbal tonic designed specifically for men experiencing low stamina, erectile dysfunction, fatigue, and early prostate enlargement. It restores vitality, improves pelvic circulation, and supports hormonal balance naturally.', 'Take 2 capsules daily, preferably with evening meals.', 4500.00, 5000.00, 50, 1, 1, 1, 5.00, 54, '/images/products/mengevity-man-power.png'),
('prod-6', 'ProstaEase (Prostate Health Formula)', 'prostaease', 'cat-2', 'mens-health', 'Targeted support for enlarged prostate (BPH) and urinary flow', 'ProstaEase contains specialized herbal extracts like Saw Palmetto, Pygeum, and Zinc herbal complexes that reduce inflammation of the prostate gland, ease night-time urination, and restore a strong, uninterrupted urinary stream.', 'Take 2 capsules twice daily with meals.', 4500.00, 5200.00, 30, 1, 1, 0, 4.80, 22, '/images/products/prostaease.png'),
('prod-7', 'Femmetone (Menstrual Comfort & Harmony)', 'femmetone-menstrual-comfort', 'cat-1', 'womens-health', 'Regulates irregular periods, PMS and hormonal imbalance', 'Femmetone provides nourishing herbal support for women of all ages. It eases severe premenstrual tension, stabilizes irregular menstrual cycles, alleviates hormonal mood swings, and combats acne breakouts caused by hormonal imbalances.', 'Take 1-2 capsules twice daily starting a week before your period or continuously as prescribed.', 3500.00, 3900.00, 45, 1, 0, 1, 4.70, 19, '/images/products/femmetone-menstrual-comfort.png'),
('prod-8', 'Vital KidneyCare (Renal & Urinary Wellness)', 'vital-kidneycare', 'cat-7', 'detox-gut-kidney', 'Cleanses kidneys, flushes toxins & prevents kidney stones', 'Vital KidneyCare is a synergistic blend of diuretic and kidney-tonifying herbs that stimulate healthy filtration, reduce protein leakage in urine, break down urinary sediment/stones, and strengthen overall renal performance.', 'Take 2 capsules twice daily with plenty of drinking water throughout the day.', 4200.00, 4700.00, 28, 1, 1, 0, 4.80, 17, '/images/products/vital-kidneycare.png'),
('prod-9', 'Nature Super Detox (Full Body Cleanse)', 'nature-super-detox-amazing-body-fitness', 'cat-7', 'detox-gut-kidney', 'Complete cellular, liver and colon detoxifier', 'Nature Super Detox revitalizes the digestive tract, cleanses the liver, and eliminates years of accumulated metabolic waste. Helps flatten bloating, enhances skin glow, and jump-starts healthy weight management.', 'Take 2 capsules at night before bedtime with a glass of warm water.', 3500.00, 4000.00, 55, 1, 1, 1, 4.90, 46, '/images/products/nature-super-detox-amazing-body-fitness.png'),
('prod-10', 'Joint Guard (Arthritis & Cartilage Shield)', 'joint-guard', 'cat-6', 'joints-pain', 'Restores joint flexibility, lubricates cartilage & relieves stiffness', 'Joint Guard delivers natural herbal anti-inflammatories combined with natural chondro-protective compounds. Ideal for osteoarthritis, rheumatoid arthritis, knee stiffness, and age-related wear and tear.', 'Take 2 capsules twice daily after meals.', 3700.00, 4200.00, 35, 1, 0, 1, 4.80, 26, '/images/products/joint-guard.jpg'),
('prod-11', 'GutHarmony (Digestive & Colon Health)', 'gutharmony', 'cat-7', 'detox-gut-kidney', 'Soothes ulcers, acid reflux, gastritis & IBS', 'GutHarmony coats and protects the stomach lining, neutralizes excess gastric acid naturally, combats H. Pylori bacteria overgrowth, and alleviates painful stomach ulcers and irritable bowel syndrome.', 'Take 2 capsules twice daily, 20 minutes before breakfast and dinner.', 3600.00, 4100.00, 40, 1, 1, 0, 4.90, 33, '/images/products/gutharmony.jpg'),
('prod-12', 'SlimVital (Natural Body Fitness)', 'slimvital', 'cat-7', 'detox-gut-kidney', 'Accelerates fat breakdown and controls food cravings', 'SlimVital combines thermo-botanicals that activate stubborn visceral fat burning, curb unhealthy carbohydrate cravings, and tone the waistline without harmful stimulants or dangerous laxatives.', 'Take 2 capsules in the morning before breakfast with warm lemon water.', 3900.00, 4500.00, 30, 1, 0, 1, 4.70, 27, '/images/products/slimvital.png'),
('prod-13', 'Vital Breathwell (Fresh Breath & Lung Relief)', 'vital-breathwell-fresh-breath', 'cat-8', 'respiratory-oral', 'Clears bronchial passages, relieves asthma & chronic cough', 'Formulated for respiratory relief, asthma attacks, bronchitis, and smokers\' lungs. It thins thick mucus, expands bronchial tubes, and protects against chest infections and allergic coughing.', 'Take 2 capsules twice daily, or 1 tablespoon if liquid extract.', 3000.00, 3500.00, 25, 1, 0, 0, 4.80, 15, '/images/products/vital-breathwell-fresh-breath.png'),
('prod-14', 'PainClear (Instant Natural Pain Relief)', 'painclear', 'cat-6', 'joints-pain', 'Fast-acting herbal remedy for muscle, spine & nerve pain', 'PainClear is a fast-acting organic formula that interrupts pain pathways naturally. Excellent for chronic backache, tension headaches, muscle stiffness, and post-workout soreness without gastric side effects.', 'Take 2 capsules as needed with water, up to three times daily.', 2800.00, 3200.00, 45, 1, 0, 0, 4.70, 18, '/images/products/painclear.png'),
('prod-15', 'NatureFem (Infections Free)', 'naturefem-infections-free', 'cat-1', 'womens-health', 'Eliminates recurrent yeast infections, BV, UTI & odor', 'NatureFem is a specialized antibacterial and antifungal botanical solution for women struggling with persistent Candidiasis, bacterial vaginosis, itching, abnormal discharge, and recurring urinary tract infections.', 'Take 2 capsules twice daily for 15-30 days for complete resolution.', 3800.00, 4400.00, 35, 1, 1, 1, 4.90, 39, '/images/products/naturefem-infections-free.png'),
('prod-16', 'Vital Bicarbonate of Soda Powder (Kitchen Remedy)', 'vital-bicarbonate-of-soda-powder-amazing-kitchen-remedy', 'cat-7', 'detox-gut-kidney', 'Food-grade pure alkalizing remedy for acid balance & skin', '100% pure pharmaceutical and food-grade alkalizing powder. Restores optimal systemic pH, neutralizes hyperacidity, cleanses oral bacteria, and works as a versatile natural remedy.', 'Dissolve 1/2 teaspoon in a glass of warm water once daily, or use as directed.', 1200.00, 1500.00, 80, 1, 0, 0, 4.90, 24, '/images/products/vital-bicarbonate-of-soda-powder-amazing-kitchen-remedy.png');


-- ============================================================================
-- 4. TABLE: product_benefits (Key Clinical Benefits for Each Remedy)
-- ============================================================================
DROP TABLE IF EXISTS `product_benefits`;
CREATE TABLE `product_benefits` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `product_id` VARCHAR(64) NOT NULL,
  `benefit` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_benefit_product` (`product_id`),
  CONSTRAINT `fk_benefits_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Product Benefits
INSERT INTO `product_benefits` (`product_id`, `benefit`) VALUES
('prod-1', 'Assists in shrinking uterine fibroids and cysts naturally'),
('prod-1', 'Balances estrogen and progesterone levels'),
('prod-1', 'Relieves heavy bleeding and pelvic cramps'),
('prod-1', 'Promotes uterine cleanliness and reproductive vitality'),
('prod-2', 'Maintains optimal blood pressure levels'),
('prod-2', 'Relaxes constricted blood vessels and improves circulation'),
('prod-2', 'Reduces dizziness, palpitations, and morning headaches'),
('prod-2', 'Promotes calm cardiovascular endurance'),
('prod-3', 'Helps stabilize fasting and post-meal blood sugar levels'),
('prod-3', 'Improves cellular insulin sensitivity'),
('prod-3', 'Protects against diabetic neuropathy and organ strain'),
('prod-3', 'Boosts daily vitality and metabolic energy'),
('prod-4', 'Alleviates numbness, burning sensations, and pins-and-needles'),
('prod-4', 'Soothes sciatic and lumbar nerve inflammation'),
('prod-4', 'Enhances peripheral blood micro-circulation to nerve endings'),
('prod-4', 'Improves mobility and restful sleep'),
('prod-5', 'Boosts physical endurance, energy, and male libido'),
('prod-5', 'Improves blood flow to the pelvic region'),
('prod-5', 'Supports healthy testosterone and vitality levels'),
('prod-5', 'Reduces chronic fatigue and stress'),
('prod-9', 'Thoroughly cleanses the colon and digestive system'),
('prod-9', 'Stimulates liver detox enzymes and bile flow'),
('prod-9', 'Relieves persistent constipation and belly bloating'),
('prod-9', 'Boosts metabolism and immune resilience');


-- ============================================================================
-- 5. TABLE: orders (Customer Remedy Orders & M-Pesa Verification)
-- ============================================================================
DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders` (
  `id` VARCHAR(64) NOT NULL,
  `order_number` VARCHAR(30) NOT NULL UNIQUE,
  `customer_name` VARCHAR(100) NOT NULL,
  `customer_phone` VARCHAR(30) NOT NULL,
  `customer_email` VARCHAR(100) NULL,
  `delivery_address` TEXT NOT NULL,
  `city` VARCHAR(50) NOT NULL DEFAULT 'Nairobi',
  `payment_method` ENUM('M-PESA', 'Cash on Delivery', 'Card', 'Bank Transfer') NOT NULL DEFAULT 'M-PESA',
  `payment_status` ENUM('PENDING', 'PAID', 'FAILED') NOT NULL DEFAULT 'PENDING',
  `order_status` ENUM('PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
  `mpesa_receipt` VARCHAR(50) NULL,
  `subtotal` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  `delivery_fee` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  `total_amount` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  `notes` TEXT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_order_number` (`order_number`),
  INDEX `idx_order_phone` (`customer_phone`),
  INDEX `idx_order_status` (`order_status`),
  INDEX `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Sample Orders
INSERT INTO `orders` (`id`, `order_number`, `customer_name`, `customer_phone`, `customer_email`, `delivery_address`, `city`, `payment_method`, `payment_status`, `order_status`, `mpesa_receipt`, `subtotal`, `delivery_fee`, `total_amount`, `notes`, `created_at`) VALUES
('ord-101', 'NV-84920', 'Alice Kamau', '+254 712 345 678', 'alice.k@gmail.com', 'Westlands, Ring Road Park, Apt 4B', 'Nairobi', 'M-PESA', 'PAID', 'DELIVERED', 'QKD8938210', 4500.00, 300.00, 4800.00, 'Deliver during afternoon hours', DATE_SUB(NOW(), INTERVAL 2 DAY)),
('ord-102', 'NV-84921', 'Joseph Mutua', '+254 722 987 654', 'jmutua@gmail.com', 'Nyali Links Road, Near Cinemax', 'Mombasa', 'M-PESA', 'PAID', 'PROCESSING', 'QKX7721903', 7800.00, 500.00, 8300.00, 'Please call rider on arrival', DATE_SUB(NOW(), INTERVAL 5 HOUR));


-- ============================================================================
-- 6. TABLE: order_items (Itemized Remedy Line Items)
-- ============================================================================
DROP TABLE IF EXISTS `order_items`;
CREATE TABLE `order_items` (
  `id` VARCHAR(64) NOT NULL,
  `order_id` VARCHAR(64) NOT NULL,
  `product_id` VARCHAR(64) NOT NULL,
  `product_name` VARCHAR(150) NOT NULL,
  `quantity` INT NOT NULL DEFAULT 1,
  `unit_price` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  `total_price` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  PRIMARY KEY (`id`),
  INDEX `idx_item_order` (`order_id`),
  INDEX `idx_item_product` (`product_id`),
  CONSTRAINT `fk_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Order Items
INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `product_name`, `quantity`, `unit_price`, `total_price`) VALUES
('item-1', 'ord-101', 'prod-1', 'ClearBalance (Zero Fibroids & Hormonal Balance)', 1, 4500.00, 4500.00),
('item-2', 'ord-102', 'prod-2', 'BP Harmony (Healthy Blood Flow)', 2, 3900.00, 7800.00);


-- ============================================================================
-- 7. TABLE: consultations (Patient Appointments & Medical Intake Queue)
-- ============================================================================
DROP TABLE IF EXISTS `consultations`;
CREATE TABLE `consultations` (
  `id` VARCHAR(64) NOT NULL,
  `full_name` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `email` VARCHAR(100) NULL,
  `age` INT NULL,
  `gender` ENUM('Female', 'Male', 'Other') NOT NULL DEFAULT 'Female',
  `condition_name` VARCHAR(150) NOT NULL,
  `preferred_date` DATE NULL,
  `preferred_time` VARCHAR(50) NULL,
  `message` TEXT NULL,
  `vitals` TEXT NULL,
  `triage_notes` TEXT NULL,
  `diagnosis_notes` TEXT NULL,
  `prescribed_remedy` TEXT NULL,
  `status` ENUM('PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_consultation_phone` (`phone`),
  INDEX `idx_consultation_status` (`status`),
  INDEX `idx_consultation_date` (`preferred_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Patient Consultations
INSERT INTO `consultations` (`id`, `full_name`, `phone`, `email`, `age`, `gender`, `condition_name`, `preferred_date`, `preferred_time`, `message`, `vitals`, `triage_notes`, `diagnosis_notes`, `prescribed_remedy`, `status`, `created_at`) VALUES
('cons-1', 'Sarah Omwenga', '+254 733 112 233', 'sarah.o@gmail.com', 34, 'Female', 'Uterine Fibroids & Pelvic Pain', '2026-10-15', 'Morning (9:00 AM - 12:00 PM)', 'Diagnosed with multiple intramural fibroids (4cm & 6cm). Seeking natural dissolution without surgical intervention.', 'BP: 118/76 mmHg | Pulse: 72 bpm | Temp: 36.6°C', 'Patient reports chronic lower abdominal heaviness and irregular cycles.', 'Symptomatic Uterine Leiomyoma (Intramural). Hormonal imbalance secondary to estrogen dominance.', '1. ClearBalance Formula (500mg) - 2 caps 2x daily before meals\n2. Pure Detox Herbal Infusion - 1 sachet morning & evening\n3. Castor Oil Abdominal Compress - 3x weekly at bedtime', 'PENDING', DATE_SUB(NOW(), INTERVAL 8 HOUR)),
('cons-2', 'Brian Kipkorir', '+254 701 445 566', 'bkipkorir@yahoo.com', 52, 'Male', 'Diabetes & Blood Sugar', '2026-10-16', 'Afternoon (1:00 PM - 4:00 PM)', 'High fasting blood sugar (11.2) and numbness in feet. Need herbal management.', 'BP: 135/88 mmHg | Pulse: 78 bpm | Random Glucose: 11.2 mmol/L', 'Patient reports peripheral tingling in lower extremities and postprandial fatigue.', 'Type 2 Diabetes Mellitus with mild peripheral neuropathy.', '1. Super Glucoherb Capsules - 2 caps 30 mins before meals\n2. Nerve Flex Botanical Elixir - 15ml twice daily after food', 'CONFIRMED', DATE_SUB(NOW(), INTERVAL 1 DAY));



-- ============================================================================
-- 8. TABLE: inquiries (Contact Form Messages)
-- ============================================================================
DROP TABLE IF EXISTS `inquiries`;
CREATE TABLE `inquiries` (
  `id` VARCHAR(64) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(30) NULL,
  `subject` VARCHAR(150) NOT NULL,
  `message` TEXT NOT NULL,
  `is_read` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_inquiry_read` (`is_read`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Inquiries
INSERT INTO `inquiries` (`id`, `name`, `email`, `phone`, `subject`, `message`, `is_read`) VALUES
('inq-1', 'Dr. Grace Nyambura', 'g.nyambura@knh.or.ke', '+254 722 000 111', 'Bulk Organic Clinic Supplies', 'Inquiring about clinical partnerships and wholesale delivery of ClearBalance & Glucoherb for patient wellness support in Nakuru.', 0);


-- ============================================================================
-- 9. TABLE: faqs (Frequently Asked Questions)
-- ============================================================================
DROP TABLE IF EXISTS `faqs`;
CREATE TABLE `faqs` (
  `id` VARCHAR(64) NOT NULL,
  `question` VARCHAR(255) NOT NULL,
  `answer` TEXT NOT NULL,
  `category` VARCHAR(50) NOT NULL DEFAULT 'General',
  `sort_order` INT NOT NULL DEFAULT 1,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed FAQs
INSERT INTO `faqs` (`id`, `question`, `answer`, `category`, `sort_order`) VALUES
('faq-1', 'Are your medicines 100% natural and safe?', 'Yes, all Nature Vital formulations are 100% organic, botanical-based remedies produced under strict herbal medicine standards (Reg. No: BN-KDS97JEY). They are free from harsh chemical additives, synthetic binders, or addictive compounds.', 'Products', 1),
('faq-2', 'How long does delivery take across Kenya?', 'We offer same-day delivery within Nairobi and surrounding areas (within 2-4 hours). For other counties across Kenya (Mombasa, Kisumu, Nakuru, Eldoret, Thika, etc.), delivery takes 24 hours via reliable courier services.', 'Shipping', 2),
('faq-3', 'How do I book a personalized consultation with Dr. Simon Kitusawa?', 'You can book a consultation directly through our website booking form, call our clinic line at +254 700 000 000, or send us a WhatsApp message. We conduct both in-person visits at our wellness center and virtual consultations.', 'Consultations', 3),
('faq-4', 'What payment methods do you accept?', 'We accept M-PESA (Till Number / Paybill), Cash on Delivery within Nairobi, Direct Bank Transfer, and major Credit/Debit cards.', 'Payments', 4),
('faq-5', 'Can I take your herbal remedies alongside conventional medicines?', 'During your personal consultation, our certified herbal practitioners review your medical history and current prescriptions to provide safe, non-interacting treatment plans.', 'Medical', 5);


-- ============================================================================
-- 10. TABLE: testimonials (Verified Patient Reviews)
-- ============================================================================
DROP TABLE IF EXISTS `testimonials`;
CREATE TABLE `testimonials` (
  `id` VARCHAR(64) NOT NULL,
  `patient_name` VARCHAR(100) NOT NULL,
  `location` VARCHAR(100) NOT NULL,
  `condition_treated` VARCHAR(150) NOT NULL,
  `review_text` TEXT NOT NULL,
  `rating` INT NOT NULL DEFAULT 5,
  `date_text` VARCHAR(50) NOT NULL,
  `is_approved` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Testimonials
INSERT INTO `testimonials` (`id`, `patient_name`, `location`, `condition_treated`, `review_text`, `rating`, `date_text`) VALUES
('test-1', 'Grace Wanjiku', 'Nairobi, Kenya', 'Fibroids & Heavy Bleeding', 'I had 5cm fibroids and was scheduled for surgery. After 3 months on ClearBalance and Dr. Kitusawa\'s dietary plan, my ultrasound showed they had completely shrunk! No surgery needed. God bless Nature Vital.', 5, 'June 2026'),
('test-2', 'David Ochieng', 'Kisumu, Kenya', 'High Blood Pressure & Neuropathy', 'BP Harmony and Nerve Flex changed my life. My numbness in my feet is gone and my blood pressure has normalized from 165/105 to 120/80 consistently.', 5, 'July 2026'),
('test-3', 'Mary Mwangi', 'Nakuru, Kenya', 'Severe Ulcers & Acid Reflux', 'GutHarmony gave me relief in just 4 days when pharmaceutical antacids failed for years. I can finally eat comfortably without burning pain.', 5, 'August 2026');


-- ============================================================================
-- 11. TABLE: site_sections (Editable Homepage CMS Content)
-- ============================================================================
DROP TABLE IF EXISTS `site_sections`;
CREATE TABLE `site_sections` (
  `id` VARCHAR(64) NOT NULL,
  `section_key` VARCHAR(100) NOT NULL UNIQUE,
  `content_json` JSON NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_section_key` (`section_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `site_sections` (`id`, `section_key`, `content_json`) VALUES
('sec-hero-philosophy', 'hero_philosophy', JSON_OBJECT(
  'scriptSubtitle', 'You Are What You Eat',
  'heading', 'The Essence of Our Healing Philosophy',
  'paragraph1', 'We are certified Natural Medicine Practitioners (Reg. No: {{regNo}}), dedicated to holistic human health and healing. At Nature Vital Wellness Centre, we are more than just practitioners — we are healers, nutritionists, and wellness guides united by a shared belief: the human body is divinely designed to heal itself when supported with the right natural tools.',
  'paragraph2', 'Our clinic was born from a deep calling to return to the wisdom of the earth and provide effective, side-effect-free alternatives in a world overwhelmed by synthetic solutions.',
  'pillars', JSON_ARRAY(
    'Over 72+ clinically-proven botanical herbal formulations',
    'Personalized consultations led by Dr. Simon Kitusawa',
    'Non-invasive dissolution of fibroids, cysts & metabolic balancing'
  ),
  'slides', JSON_ARRAY(
    JSON_OBJECT('id', 'slide-1', 'image', '/images/bottles.png', 'alt', 'Nature Vital Natural Remedies Cluster', 'caption', '100% Organic Formulations'),
    JSON_OBJECT('id', 'slide-2', 'image', '/images/remedies_cluster.png', 'alt', 'Botanical Herbal Extracts', 'caption', 'Clinically Proven Natural Therapies'),
    JSON_OBJECT('id', 'slide-3', 'image', '/images/products/nature-super-detox-amazing-body-fitness.png', 'alt', 'Complete Body Detox & Cellular Vitality', 'caption', 'Root-Cause Cellular Healing')
  )
));


-- ============================================================================
-- 12. HELPFUL VIEWS FOR ANALYTICS & CLINICAL REPORTING
-- ============================================================================

-- View: vw_order_summary
CREATE OR REPLACE VIEW `vw_order_summary` AS
SELECT 
    o.id AS order_id,
    o.order_number,
    o.customer_name,
    o.customer_phone,
    o.city,
    o.payment_method,
    o.payment_status,
    o.order_status,
    o.mpesa_receipt,
    o.total_amount,
    COUNT(i.id) AS total_items,
    o.created_at
FROM `orders` o
LEFT JOIN `order_items` i ON o.id = i.order_id
GROUP BY o.id, o.order_number, o.customer_name, o.customer_phone, o.city, o.payment_method, o.payment_status, o.order_status, o.mpesa_receipt, o.total_amount, o.created_at;

-- View: vw_patient_queue
CREATE OR REPLACE VIEW `vw_patient_queue` AS
SELECT 
    id,
    full_name,
    phone,
    email,
    age,
    gender,
    condition_name,
    preferred_date,
    preferred_time,
    status,
    created_at
FROM `consultations`
WHERE `status` IN ('PENDING', 'CONFIRMED')
ORDER BY `preferred_date` ASC, `created_at` ASC;

-- View: vw_product_inventory
CREATE OR REPLACE VIEW `vw_product_inventory` AS
SELECT 
    p.id,
    p.name,
    c.name AS category_name,
    p.price,
    p.stock_quantity,
    p.in_stock,
    p.is_featured,
    p.is_bestseller,
    p.rating,
    p.review_count
FROM `products` p
JOIN `categories` c ON p.category_id = c.id
ORDER BY p.name ASC;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================================
-- END OF DATABASE DUMP | NATURE VITAL WELLNESS CENTRE
-- ============================================================================
