import { useEffect, useState } from "react";
import { Button } from "@heroui/react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <Button
        isIconOnly
        color="danger"
        aria-label="Scroll to top"
        variant="shadow"
        radius="full"
        size="lg"
        onPress={scrollToTop}
        className={`transition-all duration-300 ease-in-out shadow-lg shadow-danger/40 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-6 h-6 text-white" strokeWidth={3} />
      </Button>
    </div>
  );
}
