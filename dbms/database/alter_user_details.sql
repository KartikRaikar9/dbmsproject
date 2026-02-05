USE showroom_service_db;

-- Add columns expected by server.js if they don't exist
-- Add columns expected by server.js if they don't exist (works on MySQL versions that don't support ADD COLUMN IF NOT EXISTS)
-- Each block checks INFORMATION_SCHEMA and runs an ALTER TABLE only when the column is missing.

SET @cnt := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
             WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'User_Details' AND COLUMN_NAME = 'Aadhar_License');
SET @sql = IF(@cnt = 0, 'ALTER TABLE `User_Details` ADD COLUMN `Aadhar_License` VARCHAR(20);', 'SELECT 1;');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
-- Add indexes if missing (some MySQL versions do not support CREATE INDEX IF NOT EXISTS)
SET @idxCnt := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS
                WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'User_Details' AND INDEX_NAME = 'idx_user_contact');
SET @sql = IF(@idxCnt = 0, 'CREATE INDEX idx_user_contact ON `User_Details` (`Contact`);', 'SELECT 1;');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @idxCnt := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS
                WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'User_Details' AND INDEX_NAME = 'idx_user_email');
SET @sql = IF(@idxCnt = 0, 'CREATE INDEX idx_user_email ON `User_Details` (`Email`);', 'SELECT 1;');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
SET @sql = IF(@cnt = 0, 'ALTER TABLE `User_Details` ADD COLUMN `Photo_Path` VARCHAR(255);', 'SELECT 1;');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @cnt := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
             WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'User_Details' AND COLUMN_NAME = 'No_of_Vehicles');
SET @sql = IF(@cnt = 0, 'ALTER TABLE `User_Details` ADD COLUMN `No_of_Vehicles` INT DEFAULT 0;', 'SELECT 1;');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @cnt := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
             WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'User_Details' AND COLUMN_NAME = 'Google_ID');
SET @sql = IF(@cnt = 0, 'ALTER TABLE `User_Details` ADD COLUMN `Google_ID` VARCHAR(255);', 'SELECT 1;');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @cnt := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
             WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'User_Details' AND COLUMN_NAME = 'Password_Hash');
SET @sql = IF(@cnt = 0, 'ALTER TABLE `User_Details` ADD COLUMN `Password_Hash` VARCHAR(255);', 'SELECT 1;');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @cnt := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
             WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'User_Details' AND COLUMN_NAME = 'Created_At');
SET @sql = IF(@cnt = 0, 'ALTER TABLE `User_Details` ADD COLUMN `Created_At` TIMESTAMP DEFAULT CURRENT_TIMESTAMP;', 'SELECT 1;');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @cnt := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
             WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'User_Details' AND COLUMN_NAME = 'Updated_At');
SET @sql = IF(@cnt = 0, 'ALTER TABLE `User_Details` ADD COLUMN `Updated_At` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;', 'SELECT 1;');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add indexes if missing (no-op if already present)
CREATE INDEX IF NOT EXISTS idx_user_contact ON User_Details(Contact);
CREATE INDEX IF NOT EXISTS idx_user_email ON User_Details(Email);
