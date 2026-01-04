import { useEffect, useState, useRef } from "react";
import "./index.scss";
import {
  getDownedVersion,
  getNvmVersion,
  getCandownVersion,
  installVersion,
  useVersion,
  unInstallVersion,
} from "@/utils/nvmCmd";
import {
  Spinner,
  Chip,
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  addToast,
} from "@heroui/react";
import VersionIconUrl from "./images/version.svg";
import UseIconUrl from "./images/use.svg";
import UninstallIconUrl from "./images/uninstall.svg";
import NotVersionIconUrl from "./images/not-version.svg";
import { confirm } from "@tauri-apps/plugin-dialog";
import Loading from "../loading";

const Downed = () => {
  // 使用加载弹窗Ref对象
  const useLoadingRef = useRef(null);

  // 卸载加载弹窗Ref对象
  const unInstallRef = useRef(null);

  // 已下载版本列表
  const [downedVersions, setDownedVersions] = useState([]);

  // 获取已下载版本列表加载标识
  const [isGetDownedVersionsLoading, setIsGetDownedVersionsLoading] =
    useState(false);

  // effect
  useEffect(() => {
    getDownedVersions();
  }, []);

  // 获取已下载版本列表
  const getDownedVersions = async () => {
    setIsGetDownedVersionsLoading(true);
    await getDownedVersion()
      .then((res) => {
        setDownedVersions([...res]);
      })
      .finally(() => {
        setIsGetDownedVersionsLoading(false);
      });
  };

  // 使用版本
  const useVersionFunc = async (version) => {
    const answer = await confirm(`确定要切换至 ${version} 版本吗？`, {
      title: "提示",
      kind: "warning",
    }).then(async (res) => {
      if (res) {
        if (useLoadingRef.current) {
          useLoadingRef.current.onOpen();
        }
        await useVersion(version).then((res) => {
          getDownedVersions();
          if (useLoadingRef.current) {
            useLoadingRef.current.onClose();
            addToast({
              title: "提示",
              description: `已切换 ${version} 版本成功！`,
              color: "success",
            });
          }
        });
      }
    });
  };

  // 卸载版本
  const unInstallVersionFunc = async (version) => {
    console.log("卸载版本", version);
    console.log(downedVersions);

    const answer = await confirm(`确定要卸载 ${version} 版本吗？`, {
      title: "提示",
      kind: "warning",
    }).then(async (res) => {
      if (res) {
        if (unInstallRef.current) {
          unInstallRef.current.onOpen();
        }
        await unInstallVersion(version).then((res) => {
          getDownedVersions();
          if (unInstallRef.current) {
            unInstallRef.current.onClose();
            addToast({
              title: "提示",
              description: `已卸载 ${version} 版本成功！`,
              color: "success",
            });
          }
        });
      }
    });
  };

  return (
    <>
      <div className="downed_box">
        {downedVersions.length > 0 ? (
          <div className="downed_list_box">
            {downedVersions.map((item, index) => (
              <div className={`downed_item_box`} key={index}>
                <div className="left_box">
                  <img src={VersionIconUrl} className="icon" />
                  <span className="version_no">{item.version}</span>
                  {item.isUse ? (
                    <Chip
                      classNames={{
                        base: "bg-linear-to-br from-indigo-500 to-pink-500 border-small border-white/50 shadow-pink-500/30",
                        content: "drop-shadow-xs shadow-black text-white",
                      }}
                      className="using"
                      size="sm"
                    >
                      <span>using</span>
                    </Chip>
                  ) : null}
                </div>
                <div className="right_box">
                  {item.isUse ? null : (
                    <Button
                      className="btn"
                      color="primary"
                      variant="shadow"
                      size="sm"
                      onClick={() => {
                        useVersionFunc(item.version);
                      }}
                    >
                      <div className="btn_content">
                        <img className="icon use" src={UseIconUrl} />
                        <span className="btn_text">使用</span>
                      </div>
                    </Button>
                  )}
                  <Button
                    className="btn"
                    color="danger"
                    variant="shadow"
                    size="sm"
                    onClick={() => {
                      unInstallVersionFunc(item.version);
                    }}
                  >
                    <div className="btn_content">
                      <img className="icon uninstall" src={UninstallIconUrl} />
                      <span className="btn_text">卸载</span>
                    </div>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {isGetDownedVersionsLoading ? (
              <Spinner size="sm" className="loader_box" />
            ) : (
              <div className="not_down_version">
                <img src={NotVersionIconUrl} className="icon" />
                <span className="desc">没有已下载版本</span>
              </div>
            )}
          </>
        )}

        {/* 使用加载弹窗 */}
        <Loading title={"切换版本中"} ref={useLoadingRef} />

        {/* 卸载加载弹窗 */}
        <Loading title={"卸载版本中"} ref={unInstallRef} />
      </div>
    </>
  );
};

export default Downed;
