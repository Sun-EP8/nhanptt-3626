import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import {
  Card,
  CardBody,
  CardHeader,
  Input,
  Button,
  Divider,
  addToast,
} from "@heroui/react";
import { Mail, Lock, User, Chrome } from "lucide-react";
import { useTranslation } from "react-i18next";
import Logo from "../../assets/images/logo_new.png"

export default function SignUpPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      newErrors.name = t('auth.validation.name_required');
    }
    if (!email.trim() || !emailRegex.test(email)) {
      newErrors.email = t('auth.validation.email_invalid');
    }
    if (password.length < 6) {
      newErrors.password = t('auth.validation.password_short');
    }
    if (password !== confirmPassword) {
      newErrors.confirmPassword = t('auth.validation.password_mismatch');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const signUpMutation = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name },
        },
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      if (data.session) {
        addToast({
          title: t('auth.signup.success_title'),
          color: "success",
        });
        navigate("/");
        return;
      }
      setIsSuccess(true);
    },
    onError: (error) => {
      addToast({
        title: t('auth.signup.error_title'),
        description: error.message,
        color: "danger",
      });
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    if (validateForm()) {
      signUpMutation.mutate();
    }
  };

  const goToHomePage = () => {
    navigate('/');
  }

  if (isSuccess) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 px-4">
        <Card className="w-full max-w-md p-6 text-center">
          <CardHeader className="flex flex-col items-center gap-2">
            <div className="p-3 bg-success/10 rounded-full">
              <Mail className="w-8 h-8 text-success" />
            </div>
            <h1 className="text-2xl font-bold">{t('auth.signup.check_email_title')}</h1>
          </CardHeader>
          <CardBody>
            <p className="text-default-500 mb-4">
              {t('auth.signup.check_email_desc')} <strong>{email}</strong>
            </p>
            <Button
              color="primary"
              variant="flat"
              onPress={() => navigate("/auth/login")}
              fullWidth
            >
              {t('auth.signup.back_to_login')}
            </Button>
          </CardBody>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-black px-4">
      <Card className="w-full max-w-md p-4">
        <CardHeader className="flex flex-col gap-1 items-center">
          <div className="cursor-pointer" onClick={goToHomePage} >
            <img src={Logo} alt="AmeeCine Logo" className="w-32 h-auto"/>
          </div>
          <h1 className="text-2xl font-bold">{t('auth.signup.title')}</h1>
          <p className="text-small text-default-500">{t('auth.signup.subtitle')}</p>
        </CardHeader>

        <CardBody>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              isRequired
              label={t('auth.signup.name_label')}
              placeholder={t('auth.signup.name_placeholder')}
              type="text"
              variant="bordered"
              value={name}
              onValueChange={setName}
              startContent={<User className="text-2xl text-default-400 pointer-events-none flex-shrink-0" />}
              isInvalid={!!errors.name}
              errorMessage={errors.name}
            />

            <Input
              isRequired
              label={t('auth.signup.email_label')}
              placeholder={t('auth.signup.email_placeholder')}
              type="email"
              variant="bordered"
              value={email}
              onValueChange={setEmail}
              startContent={<Mail className="text-2xl text-default-400 pointer-events-none flex-shrink-0" />}
              isInvalid={!!errors.email}
              errorMessage={errors.email}
            />

            <Input
              isRequired
              label={t('auth.signup.password_label')}
              placeholder={t('auth.signup.password_placeholder')}
              type="password"
              variant="bordered"
              value={password}
              onValueChange={setPassword}
              startContent={<Lock className="text-2xl text-default-400 pointer-events-none flex-shrink-0" />}
              isInvalid={!!errors.password}
              errorMessage={errors.password}
            />

            <Input
              isRequired
              label={t('auth.signup.confirm_password_label')}
              placeholder={t('auth.signup.confirm_password_placeholder')}
              type="password"
              variant="bordered"
              value={confirmPassword}
              onValueChange={setConfirmPassword}
              startContent={<Lock className="text-2xl text-default-400 pointer-events-none flex-shrink-0" />}
              isInvalid={!!errors.confirmPassword}
              errorMessage={errors.confirmPassword}
            />

            <Button
              fullWidth
              type="submit"
              className="font-semibold bg-[#ee1e1e] text-white"
              isLoading={signUpMutation.isPending}
            >
              {t('auth.signup.submit_button')}
            </Button>
          </form>

          <div className="flex items-center gap-4 py-4">
            <Divider className="flex-1" />
            <p className="text-tiny text-default-500">{t('auth.signup.or')}</p>
            <Divider className="flex-1" />
          </div>

          <Button
            variant="bordered"
            startContent={<Chrome className="w-5 h-5" />}
            fullWidth
            onPress={() => googleLoginMutation.mutate()}
            isLoading={googleLoginMutation.isPending}
          >
            {t('auth.signup.continue_with_google')}
          </Button>

          <p className="text-center text-small text-default-500 mt-4">
            {t('auth.signup.already_have_account')}{" "}
            <Link to="/auth/login" className="text-[#ee1e1e] font-bold hover:underline">
              {t('auth.signup.login_link')}
            </Link>
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
