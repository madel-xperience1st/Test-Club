import React, { useState, useMemo } from 'react';
import { City } from '../types';
import { WarningIcon, CheckCircleIcon } from './icons';

const AlexandriaRejection: React.FC = () => (
  <div className="animate-shake mt-6 p-4 border-2 border-red-500 bg-red-900/50 rounded-lg text-center text-red-200 flex flex-col items-center gap-3">
    <WarningIcon className="w-12 h-12 text-red-400" />
    <h3 className="text-xl font-bold">التسجيل مغلق حالياً</h3>
    <p className="text-md">
      نأسف، لا يُسمح حاليًا للمقيمين في الإسكندرية بالانضمام.
      <br />
      برجاء المحاولة مرة أخرى بعد 100 عام.
    </p>
  </div>
);

const SuccessMessage: React.FC = () => (
    <div className="mt-6 p-6 border border-[#c5ff49]/50 bg-[#c5ff49]/10 rounded-lg text-center text-lime-200 flex flex-col items-center gap-4">
        <CheckCircleIcon className="w-16 h-16 text-[#c5ff49]" />
        <h3 className="text-2xl font-bold">تم الإرسال بنجاح!</h3>
        <p className="text-lg">
            شكراً لك. لقد تمت إضافتك إلى قائمة الانتظار.
        </p>
    </div>
);

const WaitlistForm: React.FC = () => {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isAlexandriaSelected = useMemo(() => city === City.ALEXANDRIA, [city]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    if (!name.trim()) {
      setError('الرجاء إدخال اسمك.');
      return;
    }
    if (!city) {
      setError('الرجاء اختيار مدينتك.');
      return;
    }
    if (isAlexandriaSelected) {
        // This case is handled by disabling the button, but as a fallback
        setError('لا يمكن التسجيل من هذه المدينة حالياً.');
        return;
    }

    // Handle successful submission
    console.log({ name, city });
    setIsSubmitted(true);
  };

  if (isSubmitted) {
      return <SuccessMessage />;
  }

  return (
    <div className="p-8 bg-gray-900/50 border border-gray-700 rounded-2xl shadow-2xl shadow-lime-500/5 backdrop-blur-lg">
      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-300 mb-2 text-right">
              الاسم الكامل
            </label>
            <input
              type="text"
              name="name"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="block w-full text-right rounded-md border-0 bg-white/5 py-2.5 px-3 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-[#c5ff49] sm:text-sm sm:leading-6 transition-all duration-200"
              placeholder="اكتب اسمك هنا"
            />
          </div>

          <div>
            <label htmlFor="city" className="block text-sm font-medium leading-6 text-gray-300 mb-2 text-right">
              مدينة الميلاد
            </label>
            <select
              id="city"
              name="city"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                if (error) setError(null);
              }}
              className="block w-full text-right rounded-md border-0 bg-white/5 py-2.5 pl-3 pr-10 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-[#c5ff49] sm:text-sm sm:leading-6 [&>option]:text-black transition-all duration-200"
            >
              <option value="" disabled>اختر مدينتك</option>
              {Object.values(City).map((cityName) => (
                <option key={cityName} value={cityName}>
                  {cityName}
                </option>
              ))}
            </select>
          </div>
        </div>

        {isAlexandriaSelected && <AlexandriaRejection />}
        
        {error && !isAlexandriaSelected && (
            <p className="mt-4 text-sm text-red-400 text-center">{error}</p>
        )}

        <div className="mt-8">
          <button
            type="submit"
            disabled={isAlexandriaSelected}
            className="w-full justify-center rounded-md bg-[#c5ff49] px-3 py-2.5 text-sm font-semibold leading-6 text-black shadow-sm hover:bg-lime-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c5ff49] disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
          >
            انضم لقائمة الانتظار
          </button>
        </div>
      </form>
    </div>
  );
};

export default WaitlistForm;
