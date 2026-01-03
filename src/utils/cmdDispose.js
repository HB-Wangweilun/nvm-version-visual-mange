/**
 * 判断字符串是否包含数字
 * @param {*} str 字符串
 * @returns
 */
export const hasNumber = (str) => {
  // 先判断输入是否为字符串，避免非字符串类型报错
  if (typeof str !== "string") return false;
  // \d 匹配任意数字（等价于 [0-9]），g 全局匹配
  const regex = /\d/;
  return regex.test(str);
};

/**
 * 删除字符串所有空格
 * @param {*} str 字符串
 * @returns
 */
export const removeAllSpaces = (str) => {
  // 先判断输入是否为字符串，避免非字符串类型报错
  if (typeof str !== "string") return str;
  // \s 匹配所有空白符（空格、制表符\t、换行\n等），g 全局替换
  return str.replace(/\s/g, "");
};

/**
 * 提取可下载版本列表
 * @param {*} versionsStr 版本字符串
 */
export const extractAllVersions = (versionsStr) => {
  let stdoutArr = versionsStr.split("\n");
  let versions = [
    {
      name: "CURRENT",
      title: "最新版本",
      list: [],
    },
    {
      name: "LTS",
      title: "LST版本",
      list: [],
    },
    {
      name: "OLD STABLE",
      title: "旧稳定版本",
      list: [],
    },
    {
      name: "OLD UNSTABLE",
      title: "旧不稳定版本",
      list: [],
    },
  ];
  stdoutArr = stdoutArr.filter((item) => hasNumber(item));
  stdoutArr.forEach((item) => {
    let versionRow = removeAllSpaces(item);
    let versionRows = versionRow
      .split("|")
      .filter((item) => item && item !== "");
    versionRows.forEach((version, indexVersion) => {
      versions[indexVersion].list.push(version);
    });
  });

  return versions;
};

/**
 * 提取已存在版本列表
 * @param {*} versionsStr 版本字符串
 */
export const extractExistVersions = (versionsStr) => {
  let stdoutArr = versionsStr.split("\n").filter((item) => item && item !== "");
  let versions = [];
  stdoutArr.forEach((item) => {
    let versionRow = removeAllSpaces(item);
    console.log(versionRow);
    if (versionRow.includes("*")) {
      let currentUseVersion = versionRow
        .split("*")
        .filter((item1) => item1 && item1 !== "")[0]
        .split("(")[0];
      versions.push({
        version: currentUseVersion,
        isUse: true,
      });
    } else {
      versions.push({
        version: versionRow,
        isUse: false,
      });
    }
  });
  return versions;
};
