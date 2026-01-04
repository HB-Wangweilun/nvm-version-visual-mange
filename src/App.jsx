import { useState, useEffect } from "react";
import "./App.scss";
// import { Button, ButtonGroup } from "@heroui/react";
import { Button, ButtonGroup, Spinner } from "@heroui/react";
import Downed from "./components/downed";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/core";
import { Command } from "@tauri-apps/plugin-shell";
import {
  extractAllVersions,
  extractExistVersions,
  hasNumber,
  removeAllSpaces,
} from "./utils/cmdDispose";
import HeaderTabs from "./components/headerTabs";
import { getNvmVersion } from "./utils/nvmCmd";
import { forbiddenF5 } from "./utils/sys";

const App = () => {
  // const [greetMsg, setGreetMsg] = useState("");
  // const [name, setName] = useState("");

  // async function greet() {
  //   // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
  //   setGreetMsg(await invoke("greet", { name }));
  // }

  // tab
  const [tab, setTab] = useState("downed");

  // 获取 nvm version loading 状态
  const [getNvmVersionLoading, setGetNvmVersionLoading] = useState(false);

  // nvm version
  const [nvmVersion, setNvmVersion] = useState(null);

  useEffect(() => {
    forbiddenF5();

    getNvmVersionFunc();
  }, []);

  // 切换tab点击事件
  const checkTabClick = (tab) => {
    setTab(tab);
  };

  const getNvmVersionFunc = async () => {
    setGetNvmVersionLoading(true);
    await getNvmVersion()
      .then((res) => {
        console.log("版本", res);

        setNvmVersion(res);
      })
      .finally(() => {
        setGetNvmVersionLoading(false);
      });
  };

  return (
    <>
      <div className="app_wrap">
        {getNvmVersionLoading ? (
          <Spinner
            className="nvm_version_loader"
            label="正在检测nvm版本"
            labelColor="primary"
          />
        ) : nvmVersion ? (
          <div className="app_main">
            {/* 头部 */}
            <HeaderTabs checkTab={checkTabClick} />

            {/* 主体内容 */}
            <div className="main_content_box">
              {/* 已下载 */}
              {tab === "downed" ? <Downed /> : null}
            </div>

            {/* nvm版本信息 */}
            <div className="version_info_box">nvm版本-{nvmVersion}</div>
          </div>
        ) : (
          <div>未检测到此系统的nvm</div>
        )}
      </div>
    </>
  );
};

export default App;
