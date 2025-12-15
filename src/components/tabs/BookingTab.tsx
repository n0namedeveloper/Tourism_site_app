import { Language, translations } from "../../lib/translations";
import { useState } from "react";
import { Calendar } from "../ui/calendar";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Calendar as CalendarIcon, Clock, Users, CheckCircle2, Minus, Plus, Ticket, X, Download } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BookingTabProps {
  language: Language;
}

export function BookingTab({ language }: BookingTabProps) {
  const t = translations[language].booking;
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState<string>("");
  const [adultCount, setAdultCount] = useState(0);
  const [childCount, setChildCount] = useState(0);
  const [seniorCount, setSeniorCount] = useState(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("creditCard");
  const [isBooked, setIsBooked] = useState(false);

  const totalPrice = adultCount * 35 + childCount * 20 + seniorCount * 25;
  const totalTickets = adultCount + childCount + seniorCount;
  
  const isFormComplete = date && time && totalTickets > 0 && fullName && email && phone;

  const handleBooking = () => {
    if (isFormComplete) {
      setIsBooked(true);
    }
  };

  const resetBooking = () => {
    setIsBooked(false);
    setDate(undefined);
    setTime("");
    setAdultCount(0);
    setChildCount(0);
    setSeniorCount(0);
    setFullName("");
    setEmail("");
    setPhone("");
    setPaymentMethod("creditCard");
  };

  if (isBooked) {
    const bookingNumber = `ZD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    
    return (
      <AnimatePresence>
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetBooking}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-2xl max-w-sm md:max-w-4xl lg:max-w-6xl w-full max-h-[95vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-4 rounded-t-2xl relative">
              <button
                onClick={resetBooking}
                className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="size-5 text-white" />
              </button>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-full">
                  <Ticket className="size-6 text-white" />
                </div>
                <div>
                  <h2 className="text-white">{language === 'en' ? 'Booking Confirmed' : 'Rezervácia potvrdená'}</h2>
                  <p className="text-amber-100 text-sm">{language === 'en' ? 'Your ticket is ready' : 'Váš lístok je pripravený'}</p>
                </div>
              </div>
            </div>

            {/* Ticket Content */}
            <div className="p-4 md:p-6 lg:p-8">
              {/* Success Badge */}
              <motion.div 
                className="flex items-center justify-center gap-2 p-3 bg-green-50 rounded-lg border border-green-200 mb-4 lg:mb-0"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                <CheckCircle2 className="size-5 text-green-600" />
                <span className="text-green-700 font-medium text-sm md:text-base">
                  {language === 'en' ? 'Payment Confirmed' : 'Platba potvrdená'}
                </span>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-4">
                {/* Left Column */}
                <div className="space-y-4">
                  {/* Success Badge - Desktop Only */}
                  <motion.div 
                    className="hidden lg:flex items-center justify-center gap-2 p-3 bg-green-50 rounded-lg border border-green-200"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                  >
                    <CheckCircle2 className="size-5 text-green-600" />
                    <span className="text-green-700 font-medium">
                      {language === 'en' ? 'Payment Confirmed' : 'Platba potvrdená'}
                    </span>
                  </motion.div>

                  {/* Booking Number */}
                  <div className="text-center py-4 bg-slate-50 rounded-lg">
                    <div className="text-xs text-slate-600 uppercase tracking-wider mb-1">
                      {language === 'en' ? 'Booking Number' : 'Číslo rezervácie'}
                    </div>
                    <div className="text-lg md:text-xl font-mono text-slate-900 tracking-wider">
                      {bookingNumber}
                    </div>
                  </div>

                  {/* QR Code */}
                  <div className="flex justify-center py-4">
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-slate-100 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-300">
                      <div className="text-center">
                        <div className="text-3xl md:text-4xl mb-1">📱</div>
                        <div className="text-xs text-slate-600">QR Code</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Middle Column */}
                <div className="space-y-4">
                  {/* Date & Time */}
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CalendarIcon className="size-4 text-amber-600" />
                      <div className="text-xs text-slate-600 uppercase tracking-wider">
                        {language === 'en' ? 'Date' : 'Dátum'}
                      </div>
                    </div>
                    <div className="text-sm md:text-base text-slate-900">
                      {date?.toLocaleDateString(language === 'en' ? 'en-US' : 'sk-SK', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="size-4 text-amber-600" />
                      <div className="text-xs text-slate-600 uppercase tracking-wider">
                        {language === 'en' ? 'Time' : 'Čas'}
                      </div>
                    </div>
                    <div className="text-sm md:text-base text-slate-900">{time}</div>
                  </div>

                  {/* Tickets */}
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="size-4 text-amber-600" />
                      <div className="text-xs text-slate-600 uppercase tracking-wider">
                        {language === 'en' ? 'Tickets' : 'Lístky'}
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      {adultCount > 0 && <div className="text-slate-900">{adultCount}× {t.adult}</div>}
                      {childCount > 0 && <div className="text-slate-900">{childCount}× {t.child}</div>}
                      {seniorCount > 0 && <div className="text-slate-900">{seniorCount}× {t.senior}</div>}
                    </div>
                  </div>

                  {/* Total Price */}
                  <div className="p-4 bg-amber-50 rounded-lg border-2 border-amber-200">
                    <div className="text-xs text-amber-700 uppercase tracking-wider mb-2">
                      {language === 'en' ? 'Total Price' : 'Celková cena'}
                    </div>
                    <div className="text-xl md:text-2xl text-amber-600">€{totalPrice}</div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4 md:col-span-2 lg:col-span-1">
                  {/* Contact Info */}
                  <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-amber-500 h-full flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-600 uppercase tracking-wider mb-3">
                        {language === 'en' ? 'Contact Details' : 'Kontaktné údaje'}
                      </div>
                      <div className="space-y-2 text-sm text-slate-900">
                        <div>{fullName}</div>
                        <div className="text-slate-600">{email}</div>
                        <div className="text-slate-600">{phone}</div>
                      </div>
                    </div>

                    {/* Info Message */}
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-xs text-blue-800">
                        {language === 'en' 
                          ? 'Confirmation sent to your email. Show this ticket at entrance.'
                          : 'Potvrdenie odoslané na email. Ukážte lístok pri vstupe.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <Button
                  onClick={() => window.print()}
                  variant="outline"
                  className="flex-1 gap-2"
                >
                  <Download className="size-4" />
                  {language === 'en' ? 'Download' : 'Stiahnuť'}
                </Button>
                <Button
                  onClick={resetBooking}
                  className="flex-1 bg-amber-500 hover:bg-amber-600"
                >
                  {language === 'en' ? 'Book Another' : 'Nová rezervácia'}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="mb-3 text-slate-900 px-4">{t.title}</h2>
        <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto px-4">
          {t.subtitle}
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-4 md:gap-6 px-4">
        {/* Date Selection */}
        <motion.div 
          className="bg-white p-6 rounded-xl shadow-md flex flex-col h-full"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ y: -2 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <CalendarIcon className="size-5 text-amber-600" />
            </motion.div>
            <h3 className="text-slate-900">{t.selectDate}</h3>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center">
            <motion.div
              animate={date ? { y: -10 } : { y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full flex justify-center"
            >
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={(date) => date < new Date() || date.getDay() === 0}
                className="rounded-md border-0 scale-110"
              />
            </motion.div>
            {date && (
              <motion.div 
                className="mt-2 p-3 bg-amber-50 rounded-lg border border-amber-200 w-full max-w-[280px]"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-xs text-slate-600">{language === 'en' ? 'Selected date' : 'Vybraný dátum'}:</div>
                <div className="text-sm text-slate-900 font-medium mt-0.5">
                  {date.toLocaleDateString(language === 'en' ? 'en-US' : 'sk-SK', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Time and Tickets Selection */}
        <div className="space-y-4 md:space-y-6">
          {/* Time Selection */}
          <motion.div 
            className="bg-white p-4 md:p-6 rounded-xl shadow-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ y: -2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Clock className="size-5 text-amber-600" />
              </motion.div>
              <h3 className="text-slate-900">{t.selectTime}</h3>
            </div>
            <div className="space-y-2">
              <motion.button
                onClick={() => setTime("09:00")}
                className={`w-full p-3 rounded-lg border-2 transition-all ${
                  time === "09:00"
                    ? "border-amber-500 bg-amber-50"
                    : "border-slate-200 hover:border-amber-300"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="text-slate-900">09:00 - {t.morning}</div>
              </motion.button>
              <motion.button
                onClick={() => setTime("14:00")}
                className={`w-full p-3 rounded-lg border-2 transition-all ${
                  time === "14:00"
                    ? "border-amber-500 bg-amber-50"
                    : "border-slate-200 hover:border-amber-300"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="text-slate-900">14:00 - {t.afternoon}</div>
              </motion.button>
            </div>
          </motion.div>

          {/* Tickets Selection */}
          <motion.div 
            className="bg-white p-4 md:p-6 rounded-xl shadow-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ y: -2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Users className="size-5 text-amber-600" />
              </motion.div>
              <h3 className="text-slate-900">{t.selectTickets}</h3>
            </div>
            <div className="space-y-4">
              {/* Adult */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-slate-900 text-sm md:text-base">{t.adult}</div>
                  <div className="text-xs md:text-sm text-amber-600">{t.adultPrice}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setAdultCount(Math.max(0, adultCount - 1))}
                  >
                    <Minus className="size-4" />
                  </Button>
                  <span className="w-8 text-center">{adultCount}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setAdultCount(adultCount + 1)}
                  >
                    <Plus className="size-4" />
                  </Button>
                </div>
              </div>

              {/* Child */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-slate-900 text-sm md:text-base">{t.child}</div>
                  <div className="text-xs md:text-sm text-amber-600">{t.childPrice}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setChildCount(Math.max(0, childCount - 1))}
                  >
                    <Minus className="size-4" />
                  </Button>
                  <span className="w-8 text-center">{childCount}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setChildCount(childCount + 1)}
                  >
                    <Plus className="size-4" />
                  </Button>
                </div>
              </div>

              {/* Senior */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-slate-900 text-sm md:text-base">{t.senior}</div>
                  <div className="text-xs md:text-sm text-amber-600">{t.seniorPrice}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSeniorCount(Math.max(0, seniorCount - 1))}
                  >
                    <Minus className="size-4" />
                  </Button>
                  <span className="w-8 text-center">{seniorCount}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSeniorCount(seniorCount + 1)}
                  >
                    <Plus className="size-4" />
                  </Button>
                </div>
              </div>

              <motion.div 
                className="pt-4 border-t border-slate-200"
                animate={totalPrice > 0 ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                <div className="flex justify-between items-center">
                  <span className="text-slate-900">{t.totalPrice}:</span>
                  <span className="text-xl md:text-2xl text-amber-600">€{totalPrice}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Contact Details and Payment */}
        <div className="space-y-4 md:space-y-6">
          {/* Contact Details */}
          <motion.div 
            className="bg-white p-4 md:p-6 rounded-xl shadow-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            whileHover={{ y: -2 }}
          >
            <h3 className="mb-4 text-slate-900">{t.contactDetails}</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="fullName">{t.fullName}</Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <Label htmlFor="email">{t.email}</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <Label htmlFor="phone">{t.phone}</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+421 123 456 789"
                />
              </div>
            </div>
          </motion.div>

          {/* Payment Method */}
          <motion.div 
            className="bg-white p-4 md:p-6 rounded-xl shadow-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ y: -2 }}
          >
            <h3 className="mb-4 text-slate-900">{t.paymentMethod}</h3>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="creditCard" id="creditCard" />
                <Label htmlFor="creditCard">{t.creditCard}</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="bankTransfer" id="bankTransfer" />
                <Label htmlFor="bankTransfer">{t.bankTransfer}</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="payAtEntrance" id="payAtEntrance" />
                <Label htmlFor="payAtEntrance">{t.payAtEntrance}</Label>
              </div>
            </RadioGroup>
          </motion.div>

          {/* Confirm Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <motion.div
              animate={isFormComplete ? {
                boxShadow: [
                  "0 0 0 0 rgba(245, 158, 11, 0)",
                  "0 0 0 8px rgba(245, 158, 11, 0.2)",
                  "0 0 0 0 rgba(245, 158, 11, 0)"
                ]
              } : {}}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Button
                onClick={handleBooking}
                disabled={!isFormComplete}
                className="w-full bg-amber-500 hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t.confirmBooking}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}