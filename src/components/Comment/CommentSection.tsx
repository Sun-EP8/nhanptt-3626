import { useState } from 'react';
import { Button, Textarea, Avatar, Spinner, ScrollShadow } from '@heroui/react';
import { useAuthStore } from '../../stores/authStore';
import { useComments } from '../../hooks/useComments';
import CommentItem from './CommentItem';
import { useTranslation } from 'react-i18next';

export default function CommentSection({ movieId }: { movieId: string }) {
  const { user } = useAuthStore();
  const [newComment, setNewComment] = useState<string>("");
  const { t } = useTranslation();

  const { 
    comments, 
    isLoading, 
    addComment, 
    deleteComment, 
    updateComment, 
    isAdding 
  } = useComments(movieId);

  const handleCommentSubmit = () => {
    if (!newComment.trim()) return;
    
    addComment(newComment, {
      onSuccess: () => setNewComment("")
    });
  };

  return (
    <div className="space-y-8">
      {/* Input Section */}
      {user && <div className="flex gap-4">
        <Avatar 
          src={user?.user_metadata?.avatar_url} 
          name={user?.email?.charAt(0).toUpperCase()} 
          size="md" 
          className="shrink-0" 
        />
        <div className="flex-1 flex flex-col gap-3">
          <Textarea
            variant="bordered"
            placeholder={ t('comments.suggest_comment') }
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            disabled={!user || isAdding}
            classNames={{
              input: "text-base",
              inputWrapper: "bg-zinc-900/50 border-zinc-700 data-[hover=true]:bg-zinc-900 group-data-[focus=true]:border-primary"
            }}
          />
          <div className="flex justify-end">
            <Button 
              color='primary'
              onPress={handleCommentSubmit}
              isLoading={isAdding}
              isDisabled={!user || !newComment.trim()}
              radius="full"
              className="font-semibold"
            >
              { t("comments.post") }
            </Button>
          </div>
        </div>
      </div>}

      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-bold text-white mb-2">
          { t("comments.title") }({comments.length})
        </h3>
        
        <ScrollShadow className="flex flex-col pr-2 gap-4 max-h-[500px] overflow-y-auto custom-scrollbar">
          {isLoading ? (
            <div className="flex justify-center py-10">
              <Spinner size="lg" color="danger" />
            </div>
          ) : comments.length === 0 ? (
            <p className="text-zinc-500 text-center py-8">{ t("comments.no_comments")}</p>
          ) : (
            comments.map((comment) => (
              <CommentItem 
                key={comment.id} 
                comment={comment} 
                onDelete={(id) => deleteComment(id)}
                onUpdate={(id, content) => updateComment({ id, content })}
              />
            ))
          )}
        </ScrollShadow>
      </div>
    </div>
  );
}
