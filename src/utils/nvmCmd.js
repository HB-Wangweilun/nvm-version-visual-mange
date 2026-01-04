import { Command } from "@tauri-apps/plugin-shell";
import { extractAllVersions, extractExistVersions } from "./cmdDispose";

/**
 * 获取已下载的版本
 * @returns Promise then(res:版本列表)   catch(err:错误信息)
 */
export const getDownedVersion = () => {
  return new Promise((resolve, reject) => {
    Command.create("nvmList", ["list"])
      .execute()
      .then((res) => {
        if (res.stdout.includes("No installations recognized")) {
          reject(false);
        } else {
          resolve(extractExistVersions(res.stdout));
        }
      })
      .catch((err) => {
        reject(err);
      });
  });
};

/**
 * 获取可下载版本
 * @returns Promise then(res:可下载版本)    catch(err:错误信息)
 */
export const getCandownVersion = () => {
  return new Promise((resolve, reject) => {
    Command.create("nvmListAvailable", ["list", "available"])
      .execute()
      .then((res) => {
        resolve(extractAllVersions(res.stdout));
      })
      .catch((err) => {
        reject(err);
      });
  });
};

/**
 * 下载版本
 * @param {*} version 需要下载的版本
 * @returns Promise then(res:执行结果)    catch(err:错误信息)
 */
export const installVersion = (version) => {
  return new Promise((resolve, reject) => {
    Command.create("nvmInstall", ["install", version])
      .execute()
      .then((res) => {
        if (res.stdout.includes("Installation complete")) {
          resolve(true);
        } else {
          reject(res.stdout);
        }
      })
      .catch((err) => {
        reject(err);
      });
  });
};

/**
 *
 * @param {*} version 需要卸载的版本
 * @returns Promise then(res:执行结果)    catch(err:错误信息)
 */
export const unInstallVersion = (version) => {
  return new Promise((resolve, reject) => {
    Command.create("nvmUnInstall", ["uninstall", version])
      .execute()
      .then((res) => {
        if (res.stdout.includes("done")) {
          resolve(true);
        } else {
          reject(res.stdout);
        }
      })
      .catch((err) => {
        reject(err);
      });
  });
};

/**
 * 使用版本
 * @param {*} version 需要使用的版本
 * @returns Promise then(res:执行结果)    catch(err:错误信息)
 */
export const useVersion = (version) => {
  return new Promise((resolve, reject) => {
    Command.create("nvmUse", ["use", version])
      .execute()
      .then((res) => {
        if (res.stdout.includes("Now using node")) {
          resolve(true);
        } else {
          reject(res.stdout);
        }
      })
      .catch((err) => {
        reject(err);
      });
  });
};

/**
 * 获取nvm版本
 * @returns Promise then(res:执行结果)    catch(err:错误信息)
 */
export const getNvmVersion = () => {
  return new Promise((resolve, reject) => {
    Command.create("nvmVersion", ["version"])
      .execute()
      .then((res) => {
        resolve(res.stdout);
      })
      .catch((err) => {
        reject(err);
      });
  });
};
