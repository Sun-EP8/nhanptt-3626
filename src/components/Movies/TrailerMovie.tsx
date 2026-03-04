import React from "react";
import { Modal, ModalContent, ModalBody } from "@heroui/react";
import { useTranslation } from "react-i18next";

interface TrailerModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  youtubeKey: string | null;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({ 
  isOpen, 
  onOpenChange, 
  youtubeKey 
}) => {
  const { t } = useTranslation();

  return (
    <Modal 
      isOpen={isOpen} 
      onOpenChange={onOpenChange} 
      size="4xl"
      backdrop="blur"
      placement="center"
      classNames={{
        base: "bg-black text-white",
        closeButton: "hover:bg-zinc-800/50 active:bg-zinc-800 text-white",
      }}
    >
      <ModalContent>
          <>
            <ModalBody className="p-0 overflow-hidden bg-black">
              {youtubeKey ? (
                <div className="relative w-full aspect-video">
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${youtubeKey}?autoplay=1&rel=0&modestbranding=1`}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              ) : (
                <div className="flex items-center justify-center h-100 text-zinc-500">
                  {t('movies.no_trailer')}
                </div>
              )}
            </ModalBody>
          </>
      </ModalContent>
    </Modal>
  );
};
