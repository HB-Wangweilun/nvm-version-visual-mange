import { useEffect, useState, version } from "react";
import "./index.scss";
import {
  getDownedVersion,
  getNvmVersion,
  getCandownVersion,
  installVersion,
  useVersion,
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
} from "@heroui/react";
import VersionIconUrl from "./images/version.svg";
import UseIconUrl from "./images/use.svg";
import UninstallIconUrl from "./images/uninstall.svg";
import NotVersionIconUrl from "./images/not-version.svg";

const Downed = () => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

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

    // await getNvmVersion().then((res) => {
    //   console.log(res);
    // });

    // await getCandownVersion().then((res) => {
    //   console.log(res);
    // });

    // await installVersion("17").then((res) => {
    //   console.log(res);
    // });
  };

  // 使用版本
  const useVersionFunc = async (version) => {
    onOpen();
    await useVersion(version).then((res) => {
      getDownedVersions();
    });
  };

  return (
    <>
      <div className="downed_box">
        {downedVersions.length > 0 ? (
          <div className="downed_list_box">
            {downedVersions.map((item, index) => (
              <div
                className={`downed_item_box ${
                  index !== downedVersions.length - 1
                    ? "show_bottom_border"
                    : ""
                }`}
                key={index}
              >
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

        {/* 使用切换弹窗 */}
        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
          <ModalContent>
            {(onClose) => (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  Modal Title
                </ModalHeader>
                <ModalBody>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nullam pulvinar risus non risus hendrerit venenatis.
                    Pellentesque sit amet hendrerit risus, sed porttitor quam.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nullam pulvinar risus non risus hendrerit venenatis.
                    Pellentesque sit amet hendrerit risus, sed porttitor quam.
                  </p>
                  <p>
                    Magna exercitation reprehenderit magna aute tempor cupidatat
                    consequat elit dolor adipisicing. Mollit dolor eiusmod sunt
                    ex incididunt cillum quis. Velit duis sit officia eiusmod
                    Lorem aliqua enim laboris do dolor eiusmod. Et mollit
                    incididunt nisi consectetur esse laborum eiusmod pariatur
                    proident Lorem eiusmod et. Culpa deserunt nostrud ad veniam.
                  </p>
                </ModalBody>
                <ModalFooter>
                  <Button color="danger" variant="light" onPress={onClose}>
                    Close
                  </Button>
                  <Button color="primary" onPress={onClose}>
                    Action
                  </Button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>
      </div>
    </>
  );
};

export default Downed;
