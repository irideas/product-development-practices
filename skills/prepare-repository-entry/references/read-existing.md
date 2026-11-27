# 接手时确定哪个入口有效

- **新仓纸面例**：已经采用「生成一页值班报告」，本地无源码与共享修订。起草 README 说明用途，起草 AGENTS 说明已知约定和未定义的命令。若给了可读规格原件且路径、段落已核，填入其引用；若同时提供规格拟文，标明拟写位置和建议链接，实际落地后再读回；若只有约定或指定路径，把已知范围写入入口并注明规格原件未核，先留链接缺口。只交纸面文字时，本地文件与共享可达均未核。
- **已有仓纸面例**：固定 A 的 `docs/guide.md` 写保存后确认，工作树 W 的同段未提交文本写确认后保存。问 A 时用 `git show A:docs/guide.md` 的形式，换成实际提交。问 W 时从工作树根读实际文件及 HEAD，可用 `git -C /path/to/worktree status --short -- docs/guide.md` 只读相关状态。出现同名维护线不能用本地分支代替远端指向。
- **首页纸面反验**：当采用者要用 GitHub 首页导航，从真实读者入口看实际显示。只具固定树时，GitHub 顺位为 `.github`、根、`docs`。并存的旧 `.github/README.md` 如无回指，可报告按顺位预计旧页、未见根入口；线上实际展示、权限和可达性继续未证。若实际观察有相称入口，再写线上所见。[GitHub README 顺位](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
