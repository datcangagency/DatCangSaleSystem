-- Vai tro Truong phong; huy khoan thu (giu dong, khong xoa). Sao luu du lieu truoc khi chay.
CREATE TABLE users_new (
  username TEXT PRIMARY KEY, ten TEXT NOT NULL, role TEXT NOT NULL CHECK (role IN ('Admin','Trưởng phòng','QLDA','Sale')),
  salt TEXT NOT NULL, hash TEXT NOT NULL, iters INTEGER NOT NULL,
  must_change INTEGER NOT NULL DEFAULT 1, fails INTEGER NOT NULL DEFAULT 0,
  locked_until INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1
);
INSERT INTO users_new (username,ten,role,salt,hash,iters,must_change,fails,locked_until,active)
  SELECT username,ten,role,salt,hash,iters,must_change,fails,locked_until,active FROM users;
DROP TABLE users;
ALTER TABLE users_new RENAME TO users;
ALTER TABLE thu_tien ADD COLUMN huy_luc INTEGER NOT NULL DEFAULT 0;
ALTER TABLE thu_tien ADD COLUMN huy_boi TEXT NOT NULL DEFAULT '';
ALTER TABLE thu_tien ADD COLUMN huy_ly_do TEXT NOT NULL DEFAULT '';
