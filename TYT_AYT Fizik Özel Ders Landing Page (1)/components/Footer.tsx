import { AtomIcon } from "./PhysicsIcons";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { Facebook, Instagram, Youtube, Twitter, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    services: [
      { name: "TYT Fizik", href: "#" },
      { name: "AYT Fizik", href: "#" },
      { name: "LGS Fizik", href: "#" },
      { name: "Özel Ders", href: "#" }
    ],
    support: [
      { name: "Yardım Merkezi", href: "#" },
      { name: "Canlı Destek", href: "#" },
      { name: "SSS", href: "#" },
      { name: "İletişim", href: "#contact" }
    ],
    company: [
      { name: "Hakkımızda", href: "#" },
      { name: "Eğitmen Ol", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Başarı Hikayeleri", href: "#" }
    ]
  };

  const socialLinks = [
    { icon: <Facebook className="w-4 h-4" />, href: "#", name: "Facebook" },
    { icon: <Instagram className="w-4 h-4" />, href: "#", name: "Instagram" },
    { icon: <Youtube className="w-4 h-4" />, href: "#", name: "YouTube" },
    { icon: <Twitter className="w-4 h-4" />, href: "#", name: "Twitter" }
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <AtomIcon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-foreground">FizikPro</span>
                <span className="text-xs text-muted-foreground">TYT/AYT Özel Ders</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-6 max-w-md">
              TYT/AYT fizik sınavlarında başarıya ulaşmanız için uzman eğitmenlerle 
              birebir özel dersler ve kişiselleştirilmiş öğrenme deneyimi.
            </p>
            
            {/* Newsletter */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm">Haftalık Fizik İpuçları</h4>
              <div className="flex space-x-2">
                <Input 
                  placeholder="E-posta adresiniz" 
                  className="flex-1"
                />
                <Button size="sm">
                  <Mail className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-medium mb-4">Hizmetler</h4>
            <ul className="space-y-3">
              {links.services.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-medium mb-4">Destek</h4>
            <ul className="space-y-3">
              {links.support.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-medium mb-4">Şirket</h4>
            <ul className="space-y-3">
              {links.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">
            © {currentYear} FizikPro. Tüm hakları saklıdır.
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">Bizi takip edin:</span>
            <div className="flex space-x-2">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8"
                  asChild
                >
                  <a href={social.href} aria-label={social.name}>
                    {social.icon}
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Legal Links */}
          <div className="flex items-center space-x-4 text-sm">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Gizlilik Politikası
            </a>
            <span className="text-muted-foreground">•</span>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Kullanım Şartları
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}