import { useState, useRef, type ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useMutation, useIsMutating } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import { useAuthStore } from "../stores/authStore";
import {
  addToast,
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  Avatar,
  Divider,
  Spacer,
  Badge
} from "@heroui/react";
import { Camera, LogOut, Save, User as UserIcon, Mail, UploadCloud } from "lucide-react";

export default function ProfilePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { user, session, setUser } = useAuthStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState(user?.user_metadata?.full_name || "");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const isUpdatingGlobal = useIsMutating({ mutationKey: ['updateProfile'] });

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 2 * 1024 * 1024) {
        addToast({ title: t('profile.file_too_large'), color: "danger" });
        return;
      }

      setUploadFile(file);
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const updateProfileMutation = useMutation({
    mutationKey: ['updateProfile'],
    mutationFn: async () => {
      let finalAvatarUrl = user?.user_metadata?.avatar_url || "";

      if (uploadFile && user) {
        const fileExt = uploadFile.name.split('.').pop();
        const fileName = `${user.id}-${Date.now()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(filePath, uploadFile);

        if (uploadError) throw uploadError;
        const { data: { publicUrl } } = supabase.storage
          .from('avatars')
          .getPublicUrl(filePath);
          
        finalAvatarUrl = publicUrl;
      }

      const { data, error } = await supabase.auth.updateUser({
        data: {
          full_name: fullName,
          avatar_url: finalAvatarUrl,
        },
      });

      if (error) throw error;
      return { user: data.user, finalAvatarUrl };
    },
    onSuccess: (data) => {
      if (data.user) {
        setUser(data.user);
        setPreviewUrl(null);
        setUploadFile(null);
      }
      addToast({
        title: t('profile.update_success'),
        description: t('profile.update_success_description'),
        color: "success",
      });
    },
    onError: (error) => {
      addToast({
        title: "Lỗi cập nhật",
        description: error.message,
        color: "danger",
      });
    },
  });

  // --- API: LOGOUT ---
  const logoutMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    },
    onSuccess: () => navigate("/auth/login"),
  });

  if (!session) return null;

  return (
    <div className="min-h-screen bg-black text-gray-900 flex flex-col items-center p-4 md:p-8 ">
      <div className="w-full max-w-7xl px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3 text-white">
              {t('profile.title')}
            </h1>
          </div>
          <Button 
            color="danger" 
            variant="flat" 
            startContent={<LogOut className="w-4 h-4" />}
            onPress={() => logoutMutation.mutate()}
            isLoading={logoutMutation.isPending}
          >
            {t('profile.logout')}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <Card className="bg-white border border-gray-200 shadow-sm">
              <CardBody className="flex flex-col items-center gap-6 py-8">
                <div className="relative group">
                  <Badge
                    content={<Camera size={14} />}
                    color="primary"
                    shape="circle"
                    placement="bottom-right"
                    className="cursor-pointer border-2 border-white"
                  >
                    <Avatar 
                      src={previewUrl || user?.user_metadata?.avatar_url} 
                      className="w-32 h-32 text-large transition-transform group-hover:scale-105" 
                      isBordered 
                      color={previewUrl ? "success" : "default"}
                    />
                  </Badge>

                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleFileSelect}
                  />

                  <div 
                    onClick={triggerFileInput}
                    className="absolute inset-0 rounded-full cursor-pointer z-10"
                  />
                </div>

                <div className="text-center space-y-1">
                  <h2 className="text-xl font-bold text-gray-900">
                    {fullName || t('profile.no_name')}
                  </h2>
                  <p className="text-gray-500 text-sm">{user?.email}</p>
                  
                  {previewUrl && (
                    <p className="text-success text-xs font-medium animate-pulse mt-2">
                      {t('profile.avatar_preview_warning')}
                    </p>
                  )}
                </div>

                <Button 
                  size="sm" 
                  variant="bordered" 
                  startContent={<UploadCloud size={16} />}
                  onPress={triggerFileInput}
                >
                  {t('profile.upload_avatar')}
                </Button>
              </CardBody>
            </Card>
          </div>

          <div className="md:col-span-8">
            <Card className="bg-white border border-gray-200 shadow-sm h-full">
              <CardHeader className="px-6 pt-6 pb-0 border-b border-gray-100 mb-4">
                <h3 className="text-lg font-semibold text-gray-800">{t('profile.details')}</h3>
              </CardHeader>
              
              <CardBody className="gap-6 p-6">
                <div className="grid gap-6">
                  <Input
                    isReadOnly
                    label={t('profile.email')}
                    value={user?.email || ""}
                    variant="bordered"
                    labelPlacement="outside"
                    placeholder=" "
                    startContent={<Mail className="text-gray-400 w-4 h-4" />}
                    classNames={{
                      label: "text-gray-600 font-medium mb-2",
                      inputWrapper: "bg-gray-50 border-gray-200 hover:border-gray-200 cursor-not-allowed",
                      input: "text-gray-500",
                    }}
                  />

                  <Input
                    label={t('profile.full_name')}
                    placeholder={t('profile.full_name_placeholder')}
                    value={fullName}
                    onValueChange={setFullName}
                    variant="bordered"
                    labelPlacement="outside"
                    startContent={<UserIcon className="text-gray-400 w-4 h-4" />}
                    classNames={{
                      label: "text-gray-600 font-medium mb-2",
                      inputWrapper: "bg-white border-gray-300 hover:border-gray-400 focus-within:!border-primary",
                      input: "text-gray-900",
                    }}
                  />
                </div>

                <Spacer y={4} />
                <Divider />
                <Spacer y={2} />

                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">
                    {t('profile.last_sign_in_at')} {new Date(user?.last_sign_in_at || "").toLocaleDateString()}
                  </span>
                  <Button
                    startContent={<Save className="w-4 h-4" />}
                    onPress={() => updateProfileMutation.mutate()}
                    isLoading={updateProfileMutation.isPending || isUpdatingGlobal > 0}
                    className="bg-[#ef1e1e] text-white font-semibold shadow-md shadow-danger/20"
                  >
                    {t('profile.save_changes')}
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
