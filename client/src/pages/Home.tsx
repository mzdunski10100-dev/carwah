import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Star, CheckCircle2, MapPin, Phone, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

/**
 * CARWASHTRN Landing Page
 * Design: Minimalist Luxury with Deep Blue Accents
 * Typography: Playfair Display (headlines) + Poppins (body)
 * Color Palette: White, Charcoal, Light Gray + Deep Blue (#1e3a8a)
 */

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    model: "",
    service: "",
    date: "",
    notes: "",
  });

  const handleFormChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceSelect = (value: string) => {
    setFormData((prev) => ({ ...prev, service: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.model || !formData.service || !formData.date) {
      toast.error("Proszę wypełnić wszystkie wymagane pola");
      return;
    }
    toast.success("Dziękujemy! Skontaktujemy się z Tobą wkrótce.");
    setFormData({ name: "", phone: "", model: "", service: "", date: "", notes: "" });
  };

  const services = [
    {
      title: "Detailing zewnętrzny i mycie ręczne",
      description: "Profesjonalne czyszczenie karoserii z użyciem najwyższej jakości produktów",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663539664949/3TQWGB9VEcteZiAhUHFSen/hero-luxury-car-Q2z9prNrVfaKj2i4YoN7zz.webp",
    },
    {
      title: "Dogłębne czyszczenie wnętrza",
      description: "Czyszczenie foteli, dywanów i wszystkich powierzchni wewnątrz pojazdu",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663539664949/3TQWGB9VEcteZiAhUHFSen/service-interior-detailing-dGMdeZbNjHdrFcvsEmfZ6B.webp",
    },
    {
      title: "Korekta lakieru i polerowanie",
      description: "Usuwanie zarysowań i przywracanie głębi koloru lakieru",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663539664949/3TQWGB9VEcteZiAhUHFSen/service-paint-correction-en5662P74ji7u6y2YckLPt.webp",
    },
    {
      title: "Powłoka ceramiczna",
      description: "Ochrona lakieru na długi czas z efektem hydrofobowym",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663539664949/3TQWGB9VEcteZiAhUHFSen/service-ceramic-coating-bPaBY5HDEeTSTcssRZDyEj.webp",
    },
  ];

  const testimonials = [
    {
      name: "Marek K.",
      text: "Auto wyglądało jak nowe po usłudze! Profesjonalizm na najwyższym poziomie.",
      rating: 5,
    },
    {
      name: "Anna W.",
      text: "Bardzo profesjonalnie i dokładnie. Polecam wszystkim właścicielom aut premium!",
      rating: 5,
    },
    {
      name: "Piotr M.",
      text: "Najlepszy detailing w Toruniu. Wracam tu regularnie.",
      rating: 5,
    },
  ];

  const whyUs = [
    { icon: "🚗", title: "Profesjonalny sprzęt", description: "Najwyższej jakości urządzenia detailingowe" },
    { icon: "🧼", title: "Wysoka dbałość o szczegóły", description: "Każdy detal ma znaczenie" },
    { icon: "⏱️", title: "Elastyczne terminy", description: "Rezerwacja dostosowana do Twojego harmonogramu" },
    { icon: "💎", title: "Efekt premium", description: "Rezultaty na poziomie salonowym" },
    { icon: "📍", title: "Lokalna firma", description: "Znamy Toruń i jego okolicę" },
  ];

  const process = [
    { step: 1, title: "Rezerwujesz termin online", description: "Wybierz wygodny dla Ciebie czas" },
    { step: 2, title: "Potwierdzamy szczegóły", description: "Skontaktujemy się z potwierdzeniem" },
    { step: 3, title: "Wykonujemy detailing", description: "Profesjonalna obsługa Twojego auta" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="container py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">CARWASHTRN</div>
          <a href="#contact" className="cta-button">
            Zarezerwuj termin
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663539664949/3TQWGB9VEcteZiAhUHFSen/hero-luxury-car-Q2z9prNrVfaKj2i4YoN7zz.webp')`,
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative container max-w-2xl text-center text-white z-10">
          <h1 className="mb-6 leading-tight">Premium detailing samochodowy w Toruniu</h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Sprawimy, że Twoje auto będzie jak nowe
          </p>
          <p className="text-lg mb-12 text-gray-200">
            Profesjonalne czyszczenie wnętrza, korekta lakieru i detailing zewnętrzny na poziomie salonowym
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="bg-primary text-white px-8 py-4 font-medium hover:shadow-lg hover:scale-105 transition-all duration-200">
              Zarezerwuj termin detailingu
            </a>
            <div className="flex items-center justify-center gap-2 text-white">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span>Setki zadowolonych klientów</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="section-title">
            <h2 className="mb-4">Zaufali nam klienci z Torunia</h2>
            <p className="text-muted-foreground text-lg">Stałe grono powracających klientów</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="p-6 bg-white border-border">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-foreground mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-primary">{testimonial.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="section-title">
            <h2 className="mb-4">Nasze usługi detailingu</h2>
            <p className="text-muted-foreground text-lg">Kompleksowa opieka nad Twoim pojazdem</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="group overflow-hidden">
                <div className="h-64 md:h-80 overflow-hidden mb-6">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-2xl mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <a href="#contact" className="cta-button inline-block">
                  Zarezerwuj termin detailingu
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="section-title">
            <h2 className="mb-4">Dlaczego CARWASHTRN?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {whyUs.map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="section-title">
            <h2 className="mb-4">Jak wygląda proces?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {process.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#contact" className="cta-button inline-block">
              Zarezerwuj termin detailingu
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-16 md:py-24 bg-gray-50">
        <div className="container max-w-2xl">
          <div className="section-title">
            <h2 className="mb-4">Zarezerwuj termin detailingu</h2>
            <p className="text-muted-foreground text-lg">Odpowiadamy szybko i potwierdzamy termin. Bez zobowiązań.</p>
          </div>

          <Card className="p-8 bg-white border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-foreground font-medium">
                  Imię *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="Twoje imię"
                  className="mt-2 border-border"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-foreground font-medium">
                  Numer telefonu *
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleFormChange}
                  placeholder="+48 XXX XXX XXX"
                  className="mt-2 border-border"
                  required
                />
              </div>

              <div>
                <Label htmlFor="model" className="text-foreground font-medium">
                  Model auta *
                </Label>
                <Input
                  id="model"
                  name="model"
                  value={formData.model}
                  onChange={handleFormChange}
                  placeholder="np. BMW X5, Mercedes C-Class"
                  className="mt-2 border-border"
                  required
                />
              </div>

              <div>
                <Label htmlFor="service" className="text-foreground font-medium">
                  Wybrana usługa *
                </Label>
                <Select value={formData.service} onValueChange={handleServiceSelect}>
                  <SelectTrigger className="mt-2 border-border">
                    <SelectValue placeholder="Wybierz usługę" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="exterior">Detailing zewnętrzny i mycie ręczne</SelectItem>
                    <SelectItem value="interior">Dogłębne czyszczenie wnętrza</SelectItem>
                    <SelectItem value="paint">Korekta lakieru i polerowanie</SelectItem>
                    <SelectItem value="ceramic">Powłoka ceramiczna</SelectItem>
                    <SelectItem value="wheels">Czyszczenie felg i opon</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="date" className="text-foreground font-medium">
                  Preferowana data i godzina *
                </Label>
                <Input
                  id="date"
                  name="date"
                  type="datetime-local"
                  value={formData.date}
                  onChange={handleFormChange}
                  className="mt-2 border-border"
                  required
                />
              </div>

              <div>
                <Label htmlFor="notes" className="text-foreground font-medium">
                  Dodatkowe informacje (opcjonalnie)
                </Label>
                <Textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleFormChange}
                  placeholder="Dodaj szczegóły dotyczące Twojego pojazdu..."
                  className="mt-2 border-border"
                  rows={4}
                />
              </div>

              <Button type="submit" className="w-full bg-primary text-white py-3 font-medium hover:shadow-lg transition-all duration-200">
                Zarezerwuj termin detailingu
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="section-title">
            <h2 className="mb-4">Nasza lokalizacja</h2>
            <p className="text-muted-foreground text-lg">Odwiedź nas w Toruniu</p>
          </div>

          <div className="rounded-lg overflow-hidden h-96 border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2431.8234567890123!2d18.6!3d53.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470a7c7c7c7c7c7d%3A0x1234567890abcdef!2sTorun%2C%20Poland!5e0!3m2!1sen!2spl!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="flex gap-3">
              <MapPin className="w-6 h-6 text-primary flex-shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Adres</p>
                <p className="text-muted-foreground">Toruń, Polska</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="w-6 h-6 text-primary flex-shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Telefon</p>
                <a href="tel:+48123456789" className="text-primary hover:underline">
                  +48 123 456 789
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail className="w-6 h-6 text-primary flex-shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Email</p>
                <a href="mailto:info@carwashtrn.pl" className="text-primary hover:underline">
                  info@carwashtrn.pl
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container text-center">
          <h2 className="mb-4 text-white">Gotowy, by odświeżyć swoje auto?</h2>
          <p className="text-xl mb-8 text-blue-100">Zarezerwuj profesjonalny detailing już dziś</p>
          <a href="#contact" className="bg-white text-primary px-8 py-4 font-medium hover:shadow-lg hover:scale-105 transition-all duration-200 inline-block">
            Zarezerwuj termin detailingu
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="container text-center">
          <p>&copy; 2024 CARWASHTRN. Wszystkie prawa zastrzeżone.</p>
          <p className="text-sm mt-2">Premium detailing samochodowy w Toruniu</p>
        </div>
      </footer>
    </div>
  );
}
