import { useState } from 'react';
import { Avatar, Button, Textarea, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/react';
import { MoreVertical, Trash2, Edit3 } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import type { IComment } from '../../services/comment.service';
import { useTranslation } from 'react-i18next';

interface ICommentItemProps {
  comment: IComment;
  onDelete: (id: string) => void;
  onUpdate: (id: string, content: string) => void;
}

export default function CommentItem({ comment, onDelete, onUpdate }: ICommentItemProps) {
  const { user } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);
  const { t } = useTranslation();
  
  const isOwner = user?.id === comment.user_id;

  const handleUpdate = () => {
    onUpdate(comment.id, editContent);
    setIsEditing(false);
  };

  return (
    <div className="flex gap-4 group">
      <Avatar name={comment.user_email} size="sm" className="shrink-0" />
      <div className="flex-1">
        <div className="bg-zinc-900/50 p-3 rounded-2xl relative">
          <div className="flex justify-between items-start">
            <p className="text-xs font-bold text-white mb-1">{comment.user_email}</p>
            {isOwner && !isEditing && (
              <Dropdown className="bg-zinc-900 border border-zinc-800">
                <DropdownTrigger>
                  <Button isIconOnly size="sm" variant="light" className="opacity-0 group-hover:opacity-100">
                    <MoreVertical size={16} color="white"/>
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="Comment Actions">
                  <DropdownItem key="edit" className="text-white" startContent={<Edit3 color="white" size={14}/>} onPress={() => setIsEditing(true)}>
                    { t("edit") }
                  </DropdownItem>
                  <DropdownItem key="delete" className="text-white" startContent={<Trash2 color="white" size={14}/>} onPress={() => onDelete(comment.id)}>
                    { t("delete") }
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-2 mt-2">
              <Textarea 
                value={editContent} 
                onChange={(e) => setEditContent(e.target.value)}
                variant="bordered"
                size="sm"
              />
              <div className="flex gap-2 justify-end">
                <Button size="sm" variant="flat" onPress={() => setIsEditing(false)}>{ t('cancel') }</Button>
                <Button size="sm" color="danger" onPress={handleUpdate}>{ t('save') }</Button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-zinc-300">{comment.content}</p>
          )}
        </div>
        <p className="text-[10px] text-zinc-600 mt-1 ml-2">
          {new Date(comment.created_at).toLocaleString()}
        </p>
      </div>
    </div>
  );
}
