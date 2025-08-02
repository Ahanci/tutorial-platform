import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    level: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Form submission logic would go here
    alert("Mesajınız alındı! En kısa sürede size dönüş yapacağız.");
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: <Phone className="w-5 h-5" />,
      title: "Telefon",
      value: "+90 (555) 123 45 67",
      desc: "Her gün 09:00 - 21:00 arası"
    },
    {
      icon: <Mail className="w-5 h-5" />,
      title: "E-posta",
      value: "info@fizikpro.com",
      desc: "24 saat içinde yanıt"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Adres",
      value: "Online Eğitim Platformu",
      desc: "Türkiye geneli hizmet"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Çalışma Saatleri",
      value: "Pazartesi - Pazar",
      desc: "09:00 - 21:00"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            İletişim
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Hemen Başlayalım!
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Ücretsiz deneme dersiniz için bugün iletişime geçin. 
            Fizik derslerinde başarıya giden yolculuğunuz bir mesaj kadar yakın!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-2xl">Ücretsiz Deneme Dersi</CardTitle>
              <p className="text-muted-foreground">
                Bilgilerinizi doldurun, size özel ders planınızı hazırlayalım.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Ad Soyad *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="Adınız ve soyadınız"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">E-posta *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="ornek@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder="+90 (5XX) XXX XX XX"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="level">Sınav Türü *</Label>
                    <Select onValueChange={(value) => handleChange("level", value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Seçiniz..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tyt">TYT Hazırlık</SelectItem>
                        <SelectItem value="ayt">AYT Hazırlık</SelectItem>
                        <SelectItem value="both">TYT + AYT</SelectItem>
                        <SelectItem value="lgs">LGS Hazırlık</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Odaklanmak İstediğiniz Konular</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    placeholder="Örn: Elektrik, Dalgalar, Atom Fiziği..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Ek Notlar</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Hedefleriniz, zorlandığınız konular veya sorularınız..."
                    className="min-h-[100px]"
                  />
                </div>

                <Button type="submit" className="w-full" size="lg">
                  Ücretsiz Deneme Dersi Talep Et
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>İletişim Bilgileri</CardTitle>
                <p className="text-muted-foreground">
                  Size en uygun iletişim kanalını seçin
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        {info.icon}
                      </div>
                      <div>
                        <div className="font-medium">{info.title}</div>
                        <div className="text-sm text-foreground">{info.value}</div>
                        <div className="text-xs text-muted-foreground">{info.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-gradient-to-r from-primary/5 to-blue-500/5">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3">Özel Fırsat!</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  İlk 3 ders paketinizi %30 indirimle alın. 
                  Bu ay kayıt olan öğrenciler için geçerli.
                </p>
                <Button variant="outline" className="w-full">
                  Fırsatı Kaçırma!
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}