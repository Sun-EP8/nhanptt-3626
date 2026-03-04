import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase"
import {
  Card,
  CardBody,
  CardHeader,
  Input,
  Button,
  Tab,
  Tabs,
  Divider,
  addToast,
} from "@heroui/react";
import { Mail, Lock, Link as LinkIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import Logo from "../../assets/images/logo_new.png"

export default function LoginPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedKey, setSelectedKey] = useState<string>("password");

  const loginMutation = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      navigate("/");
      addToast({ title: t('auth.login.success_toast') });
    },
    onError: (error) => {
      addToast({ title: t('auth.login.error_toast'), description: error.message, color: "danger" });
    },
  });

  const magicLinkMutation = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: window.location.origin },
      });
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      addToast({
        title: t('auth.login.magic_link_sent_title'),
        description: t('auth.login.magic_link_sent_description'),
      });
    },
    onError: (error) => {
      addToast({ title: t('auth.login.error_toast'), description: error.message, color: "danger" });
    },
  });

  const googleLoginMutation = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin },
      });
      if (error) throw error;
      return data;
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedKey === "password") {
      loginMutation.mutate();
    } else {
      magicLinkMutation.mutate();
    }
  };

  const goToHomePage = () => {
    navigate('/');
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 px-4">
      <Card className="w-full max-w-md p-4">
        <CardHeader className="flex flex-col gap-1 items-center">
          <div className="cursor-pointer" onClick={goToHomePage} >
            <img src={Logo} alt="AmeeCine Logo" className="w-32 h-auto"/>
          </div>
          <h1 className="text-2xl font-bold">{t('auth.login.title')}</h1>
          <p className="text-small text-default-500">{t('auth.login.subtitle')}</p>
        </CardHeader>

        <CardBody>
          <Tabs
            fullWidth
            size="md"
            aria-label="Login options"
            selectedKey={selectedKey}
            onSelectionChange={(key) => setSelectedKey(key as string)}
            className="mb-6"
          >
            <Tab 
              key="password" 
              title={
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  <span>{t('auth.login.password_tab')}</span>
                </div>
              } 
            />
            <Tab 
              key="magic_link" 
              title={
                <div className="flex items-center gap-2">
                  <LinkIcon className="w-4 h-4" />
                  <span></span>
                </div>
              } 
            />
          </Tabs>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              isRequired
              label={t('auth.login.email_label')}
              placeholder={t('auth.login.email_placeholder')}
              type="email"
              variant="bordered"
              value={email}
              onValueChange={setEmail}
              startContent={
                <Mail className="text-2xl text-default-400 pointer-events-none flex-shrink-0" />
              }
            />

            {selectedKey === "password" && (
              <Input
                isRequired
                label={t('auth.login.password_label')}
                placeholder={t('auth.login.password_placeholder')}
                type="password"
                variant="bordered"
                value={password}
                onValueChange={setPassword}
                startContent={
                  <Lock className="text-2xl text-default-400 pointer-events-none flex-shrink-0" />
                }
              />
            )}

            <Button
              fullWidth
              type="submit"
              className="font-semibold bg-[#ee1e1e] text-white"
              isLoading={loginMutation.isPending || magicLinkMutation.isPending}
            >
              {selectedKey === "password" ? t('auth.login.login_button') : t('auth.login.magic_link_button')}
            </Button>
          </form>

          <div className="flex items-center gap-4 py-4">
            <Divider className="flex-1" />
            <p className="text-tiny text-default-500">{t('auth.login.or')}</p>
            <Divider className="flex-1" />
          </div>

          <Button
            variant="bordered"
            startContent={<Mail className="w-5 h-5" />} 
            fullWidth
            onPress={() => googleLoginMutation.mutate()}
            isLoading={googleLoginMutation.isPending}
          >
            {t('auth.login.continue_with_google')}
          </Button>
          <div className="flex items-center gap-2 mt-4 justify-center">
            <p className="text-small text-default-500">
              {t('auth.login.no_account')}
            </p>
            <div className="text-[#ee1e1e] cursor-pointer" onClick={() => navigate('/auth/signup')}>
              {t('auth.login.register_link')}
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
