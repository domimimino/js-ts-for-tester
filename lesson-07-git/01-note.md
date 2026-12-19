PS D:\AnhTester\js-ts-for-tester> git status
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   bai-07-git/ghi-chu.md

no changes added to commit (use "git add" and/or "git commit -a")
PS D:\AnhTester\js-ts-for-tester> git diff
diff --git a/bai-07-git/ghi-chu.md b/bai-07-git/ghi-chu.md
index 7c05e77..b122ec8 100644
--- a/bai-07-git/ghi-chu.md
+++ b/bai-07-git/ghi-chu.md
@@ -1,3 +1,4 @@
 # Ghi chú học Git

-- git status: xem trạng thái
+- git status: xem trạng thái trước và sau mỗi lệnh
+- git add: chọn thay đổi đưa vào commit

đừng gõ git restore . khi chưa xem git diff.