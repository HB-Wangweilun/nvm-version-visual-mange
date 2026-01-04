import {
  Spinner,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/react";
import { useEffect, forwardRef, useImperativeHandle } from "react";
import "./index.scss";

const Loading = forwardRef(({ title }, ref) => {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();

  // effect
  useEffect(() => {
    console.log(isOpen);
  }, []);

  // 暴露方法
  useImperativeHandle(ref, () => ({
    onOpen,
    onClose,
    onOpenChange,
  }));

  return (
    <>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        hideCloseButton={true}
        isDismissable={false}
        className="loading_modal"
      >
        <ModalContent>
          {(onClose) => (
            <>
              {/* <ModalHeader className="flex flex-col">Modal Title</ModalHeader> */}
              <ModalBody>
                <div className="loader_box">
                  <Spinner color="primary" label={title} labelColor="primary" />
                </div>
              </ModalBody>
              <ModalFooter></ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
});

export default Loading;
