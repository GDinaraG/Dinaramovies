import React, { useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Sparkles, Users, BookOpen, X, Send, MessageCircle, MessageSquare, Heart, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import individualImage from '../assets/dinara-movies-about.png';
import asyncImage from '../assets/goosebumps-2-sample-1.png';
import groupSpeakingImage from '../assets/cbf21d473cc5c0578fa8bd45a53e3835bf912e25.png';
import groupVideoImage from '../assets/7514af2591455042492ca6c1a5d6612c8415bd27.png';
import groupPracticeImage from '../assets/5520d63e3a6937241b7cc92bb867aa4be94db3df.png';
import sulphurLessonImage from '../assets/sulphur-springs-season-1-sample-1.jpg';
import goosebumpsLessonImage from '../assets/goosebumps-2-sample-2.png';

export function PricingSection() {
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const [pricingIndex, setPricingIndex] = useState(0);
  const pricingAutoDirection = useRef<1 | -1>(1);
  const [pricingViewportRef, pricingEmblaApi] = useEmblaCarousel({
    loop: false,
    align: 'center',
    startIndex: 1,
    duration: 32,
    skipSnaps: false,
    containScroll: 'trimSnaps'
  });
  const discountEndsAt = new Date('2026-08-31T23:59:59+03:00').getTime();
  const [discountTimeLeft, setDiscountTimeLeft] = useState(() => Math.max(0, discountEndsAt - Date.now()));

  useEffect(() => {
    const updateTimer = () => {
      setDiscountTimeLeft(Math.max(0, discountEndsAt - Date.now()));
    };

    updateTimer();
    const timerId = window.setInterval(updateTimer, 60_000);
    return () => window.clearInterval(timerId);
  }, [discountEndsAt]);

  const discountActive = discountTimeLeft > 0;
  const totalMinutesLeft = Math.floor(discountTimeLeft / 60_000);
  const discountDays = Math.floor(totalMinutesLeft / (60 * 24));
  const discountHours = Math.floor((totalMinutesLeft % (60 * 24)) / 60);
  const discountMinutes = totalMinutesLeft % 60;

  useEffect(() => {
    if (!pricingEmblaApi) return;
    const updateIndex = () => setPricingIndex(pricingEmblaApi.selectedScrollSnap());
    updateIndex();
    pricingEmblaApi.on('select', updateIndex);
    pricingEmblaApi.on('reInit', updateIndex);
    return () => {
      pricingEmblaApi.off('select', updateIndex);
      pricingEmblaApi.off('reInit', updateIndex);
    };
  }, [pricingEmblaApi]);

  useEffect(() => {
    if (!pricingEmblaApi || selectedFormat) return;

    const timerId = window.setTimeout(() => {
      const lastIndex = pricingEmblaApi.scrollSnapList().length - 1;

      if (pricingIndex >= lastIndex) pricingAutoDirection.current = -1;
      if (pricingIndex <= 0) pricingAutoDirection.current = 1;

      pricingEmblaApi.scrollTo(pricingIndex + pricingAutoDirection.current);
    }, 6000);

    return () => window.clearTimeout(timerId);
  }, [pricingEmblaApi, pricingIndex, selectedFormat]);

  const carouselFormats = [
    {
      key: 'group',
      label: 'Вместе',
      title: 'Пары и мини-группы',
      price: '1200',
      oldPrice: '1500 ₽',
      unit: '',
      images: [groupSpeakingImage, groupVideoImage, groupPracticeImage],
      extraBenefit: 'Подбор пары по уровню',
      description: 'Занятия в паре или мини-группе до 4 человек. Общение с единомышленниками, взаимная мотивация и более доступная цена.',
      features: ['2–4 человека', 'Общение в группе', 'Можно прийти вместе с другом'],
      format: 'Мини-группы и пары',
      icon: Users
    },
    {
      key: 'individual',
      label: 'Персонально',
      title: 'Индивидуальные занятия',
      price: '1500',
      oldPrice: '1800 ₽',
      unit: '',
      images: [individualImage],
      extraBenefit: null,
      description: 'Занятия один на один. Полное внимание преподавателя, программа под ваши цели, гибкий график и темп обучения.',
      features: ['Индивидуальная программа', 'Гибкое расписание', 'Максимум внимания'],
      format: 'Индивидуальные занятия',
      icon: Sparkles
    },
    {
      key: 'async',
      label: 'Самостоятельно',
      title: 'Асинхронные занятия',
      price: '3499',
      oldPrice: '5499 ₽',
      unit: '',
      images: [asyncImage, goosebumpsLessonImage, sulphurLessonImage],
      extraBenefit: null,
      description: 'Полная программа по фильму на ваш выбор с готовыми заданиями и автопроверкой. Я проверяю устные задания и отвечаю на вопросы в чате.',
      features: ['Личный аккаунт на 30 дней', 'Свой темп обучения', 'Обратная связь'],
      format: 'Самостоятельное прохождение',
      icon: BookOpen
    }
  ];

  useEffect(() => {
    const selectRequestedFormat = (event: Event) => {
      const requestedKey = (event as CustomEvent<{ key?: string }>).detail?.key;
      const requestedIndex = carouselFormats.findIndex((format) => format.key === requestedKey);
      if (requestedIndex >= 0) pricingEmblaApi?.scrollTo(requestedIndex);
    };

    window.addEventListener('select-pricing-format', selectRequestedFormat);
    return () => window.removeEventListener('select-pricing-format', selectRequestedFormat);
  }, [pricingEmblaApi]);

  return (
    <>
    <section id="pricing" className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="pricing-section-title text-center mb-12">Форматы и стоимость</h2>

        <div className="pricing-carousel" aria-label="Форматы и стоимость занятий">
          <button
            type="button"
            className="pricing-carousel__arrow pricing-carousel__arrow--left"
            onClick={() => pricingEmblaApi?.scrollPrev()}
            disabled={pricingIndex === 0}
            aria-label="Предыдущий формат"
          >
            <ChevronLeft size={25} />
          </button>

          <div className="pricing-carousel__viewport" ref={pricingViewportRef}>
            <div className="pricing-carousel__rail">
              {carouselFormats.map((format, index) => {
                const Icon = format.icon;
                return (
                  <article
                    className={`pricing-carousel__slide pricing-carousel__slide--${format.key}${pricingIndex === index ? ' is-selected' : ''}`}
                    key={format.key}
                  >
                    <div className="pricing-carousel__visual">
                      <div className={`pricing-carousel__photo-grid${format.images.length === 1 ? ' pricing-carousel__photo-grid--single' : ''}`} aria-hidden="true">
                        {format.images.map((image, imageIndex) => (
                          <img src={image} alt="" key={`${format.key}-${imageIndex}`} />
                        ))}
                      </div>
                      <div className="pricing-carousel__shade" />
                      <div className="pricing-carousel__headline">
                        <h3>{format.title}</h3>
                        <div className="pricing-carousel__price">
                          <strong>{format.price} ₽</strong>
                          <s>{format.oldPrice}</s>
                        </div>
                        {format.unit && <span className="pricing-carousel__unit">{format.unit}</span>}
                      </div>
                    </div>

                    <div className="pricing-carousel__body">
                      <span className="pricing-carousel__label"><Icon size={17} />{format.label}</span>
                      <p>{format.description}</p>
                      {format.key === 'individual' && discountActive && (
                        <div className="pricing-carousel__discount">
                          <span>При записи до 31 августа: 8 занятий со скидкой по слову «Август»</span>
                          <strong>{discountDays} дн. <i>:</i> {discountHours} ч. <i>:</i> {discountMinutes} мин.</strong>
                        </div>
                      )}
                      <ul>
                        {format.features.map((feature) => (
                          <li key={feature}><Check size={18} /> <span>{feature}</span></li>
                        ))}
                        {format.extraBenefit && (
                          <li><Check size={18} /> <span>{format.extraBenefit}</span></li>
                        )}
                      </ul>
                      <button type="button" onClick={() => setSelectedFormat(format.format)}>Выбрать</button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className="pricing-carousel__arrow pricing-carousel__arrow--right"
            onClick={() => pricingEmblaApi?.scrollNext()}
            disabled={pricingIndex === carouselFormats.length - 1}
            aria-label="Следующий формат"
          >
            <ChevronRight size={25} />
          </button>

          <div className="pricing-carousel__dots" aria-label="Выбор формата">
            {carouselFormats.map((format, index) => (
              <button
                type="button"
                key={format.key}
                className={pricingIndex === index ? 'is-active' : ''}
                onClick={() => pricingEmblaApi?.scrollTo(index)}
                aria-label={`Показать формат «${format.title}»`}
                aria-current={pricingIndex === index ? 'true' : undefined}
              />
            ))}
          </div>
        </div>
        
        <div className="pricing-legacy-grid grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto" aria-hidden="true">
          {/* Group */}
          <div className="pricing-format-card bg-gradient-to-br from-[#1a2347]/60 to-[#0f1629]/60 rounded-2xl p-8 backdrop-blur-sm border border-white/10 hover:border-[#ffd700]/30 transition-all duration-300 relative overflow-hidden flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <Users size={20} className="text-[#ffd700]" />
              <span className="text-xs uppercase tracking-wider text-[#ffd700] bg-[#ffd700]/10 px-4 py-1.5 rounded-full border border-[#ffd700]/30">
                Вместе
              </span>
            </div>
            
            <h3 className="mb-4">Пары и мини-группы</h3>
            <p className="text-gray-300 mb-6">
              Занятия в паре или мини-группе до 4 человек. Общение с единомышленниками, 
              взаимная мотивация и более доступная цена.
            </p>
            
            {/* Price */}
            <div className="mb-6 pb-6 border-b border-white/10">
              <div className="flex items-baseline gap-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl text-white">1200</span>
                  <span className="text-xl text-gray-400">₽</span>
                </div>
                <span className="text-lg text-gray-500 line-through whitespace-nowrap">1500 ₽</span>
              </div>
              <p className="text-sm text-gray-400 mt-2">с человека</p>
            </div>
            
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-[#ffd700] mt-1">✓</span>
                <span className="text-gray-300">2–4 человека</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#ffd700] mt-1">✓</span>
                <span className="text-gray-300">Общение в группе</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#ffd700] mt-1">✓</span>
                <span className="text-gray-300">Доступная стоимость</span>
              </li>
            </ul>

            <p
              className="text-sm text-gray-200"
              style={{
                marginTop: '18px',
                marginBottom: '12px',
                padding: '7px 12px',
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 215, 0, 0.07)',
                border: '1px solid rgba(255, 215, 0, 0.2)',
                fontSize: '13px',
                lineHeight: '1.35'
              }}
            >
              Можно прийти вместе с другом или оставить заявку на подбор.
            </p>

            <button
              type="button"
              onClick={() => setSelectedFormat('Мини-группы и пары')}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full hover:scale-105 transition-all"
              style={{
                marginTop: 'auto',
                backgroundColor: '#D3B52B',
                color: '#111827',
                boxShadow: '0 8px 22px rgba(211, 181, 43, 0.2)'
              }}
            >
              Выбрать
            </button>
          </div>

          {/* Individual */}
          <div className="pricing-format-card bg-gradient-to-br from-[#2a3557]/50 to-[#1f2740]/50 rounded-2xl p-8 backdrop-blur-sm border border-white/10 hover:border-[#ff6b9d]/30 transition-all duration-300 relative overflow-hidden flex flex-col">
            {/* Discount Badge */}
            {discountActive && (
              <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs px-3 py-1 rounded-full shadow-lg">
                -20%
              </div>
            )}
            
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={20} className="text-[#ff6b9d]" />
              <span className="text-xs uppercase tracking-wider text-[#ff6b9d] bg-[#ff6b9d]/10 px-4 py-1.5 rounded-full border border-[#ff6b9d]/30">
                Персонально
              </span>
            </div>
            
            <h3 className="mb-4">Индивидуальные занятия</h3>
            <p className="text-gray-300 mb-6">
              Занятия один на один. Полное внимание преподавателя, программа под ваши цели, 
              гибкий график и темп обучения.
            </p>
            
            {/* Price */}
            <div className="mb-6 pb-6 border-b border-white/10">
              <div className="flex items-baseline gap-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl text-white">1500</span>
                  <span className="text-xl text-gray-400">₽</span>
                </div>
                <span className="text-lg text-gray-500 line-through whitespace-nowrap">1800 ₽</span>
              </div>
              {discountActive && (
                <div
                  style={{
                    marginTop: '16px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(255, 107, 157, 0.09)',
                    border: '1px solid rgba(255, 107, 157, 0.25)'
                  }}
                >
                  <p className="text-xs text-[#ff8fab]" style={{ marginBottom: '5px' }}>
                    При записи до 31 августа: 8 занятий со скидкой<br />Кодовое слово «Август»
                  </p>
                  <p className="text-sm text-white">
                    {discountDays} дн. <span className="timer-dot text-[#ff8fab]" aria-hidden="true">:</span> {discountHours} ч. <span className="timer-dot text-[#ff8fab]" aria-hidden="true">:</span> {discountMinutes} мин.
                  </p>
                </div>
              )}
            </div>
            
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-[#ff6b9d] mt-1">✓</span>
                <span className="text-gray-300">Индивидуальная программа</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#ff6b9d] mt-1">✓</span>
                <span className="text-gray-300">Гибкое расписание</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#ff6b9d] mt-1">✓</span>
                <span className="text-gray-300">Максимум внимания</span>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => setSelectedFormat('Индивидуальные занятия')}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-white hover:scale-105 transition-all"
              style={{
                marginTop: 'auto',
                backgroundColor: '#D85F8E',
                boxShadow: '0 8px 22px rgba(216, 95, 142, 0.22)'
              }}
            >
              Выбрать
            </button>
          </div>

          {/* Course */}
          <div className="pricing-format-card bg-gradient-to-br from-[#3a4567]/50 to-[#2f3750]/50 rounded-2xl p-8 backdrop-blur-sm border border-white/10 hover:border-[#c084fc]/30 transition-all duration-300 relative overflow-hidden flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={20} className="text-[#c084fc]" />
              <span className="text-xs uppercase tracking-wider text-white bg-gradient-to-r from-purple-500 to-violet-500 px-4 py-1.5 rounded-full shadow-lg shadow-purple-500/50 border border-purple-400/50">
                Самостоятельно
              </span>
            </div>
            
            <h3 className="mb-4">Асинхронные занятия</h3>
            <p className="text-gray-300 mb-6">
              Полная программа по фильму на ваш выбор с готовыми заданиями и автопроверкой для самостоятельного просмотра и прохождения. Можно проходить в удобное время. Я даю обратную связь по устным заданиям и отвечаю на вопросы в чате.
            </p>
            
            {/* Price */}
            <div className="mb-6 pb-6 border-b border-white/10">
              <div className="flex items-baseline gap-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl text-white">3499</span>
                  <span className="text-xl text-gray-400">₽</span>
                </div>
                <span className="text-lg text-gray-500 line-through whitespace-nowrap">5499 ₽</span>
              </div>
            </div>
            
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-[#c084fc] mt-1">✓</span>
                <span className="text-gray-300">Доступ на месяц</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#c084fc] mt-1">✓</span>
                <span className="text-gray-300">Свой темп обучения</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#c084fc] mt-1">✓</span>
                <span className="text-gray-300">Обратная связь</span>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => setSelectedFormat('Самостоятельное прохождение')}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-white hover:scale-105 transition-all"
              style={{
                marginTop: 'auto',
                backgroundColor: '#8B5BD6',
                boxShadow: '0 8px 22px rgba(139, 91, 214, 0.24)'
              }}
            >
              Выбрать
            </button>
          </div>
        </div>
      </div>
    </section>

    {selectedFormat && (
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={() => setSelectedFormat(null)}
      >
        <div
          className="bg-gradient-to-br from-[#1a2347] to-[#0f1629] rounded-3xl w-full my-auto border border-white/20 shadow-2xl relative"
          style={{ maxWidth: '620px' }}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setSelectedFormat(null)}
            className="absolute top-3 right-3 p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label="Закрыть"
          >
            <X size={24} />
          </button>

          <div className="p-5 sm:p-6 space-y-6" style={{ paddingTop: '64px' }}>
            <ol
              className="space-y-3"
              style={{
                width: 'fit-content',
                maxWidth: '100%',
                margin: '0 auto'
              }}
            >
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-full bg-[#ff6b9d] text-white flex items-center justify-center text-sm">1</span>
                <span>Выберите удобный мессенджер</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-full bg-[#ff6b9d] text-white flex items-center justify-center text-sm">2</span>
                <span>Напишите название фильма или сериала</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-full bg-[#ff6b9d] text-white flex items-center justify-center text-sm">3</span>
                <span>
                  Я отвечу на вопросы и уточню детали
                  <Heart
                    size={18}
                    className="inline-block text-[#ff6b9d] fill-[#ff6b9d]"
                    style={{ marginLeft: '10px', verticalAlign: '-3px' }}
                    aria-hidden="true"
                  />
                </span>
              </li>
            </ol>

            <div className="flex flex-wrap justify-center gap-3" style={{ paddingTop: '20px' }}>
              <a
                href="https://t.me/DinaraEng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white hover:scale-105 hover:shadow-lg transition-all"
                style={{ backgroundColor: '#2AABEE' }}
              >
                <Send size={20} />
                <span>Telegram</span>
              </a>
              <a
                href="https://vk.com/dinaraeng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white hover:scale-105 hover:shadow-lg transition-all"
                style={{ backgroundColor: '#2787F5' }}
              >
                <MessageCircle size={20} />
                <span>ВКонтакте</span>
              </a>
              <a
                href="https://max.ru/u/f9LHodD0cOLhbGCH7SAovsVCzNCspvleqRZ9MPJCpqZjgELEYNfkRENbaXw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white hover:scale-105 hover:shadow-lg transition-all"
                style={{ backgroundColor: '#A855F7' }}
              >
                <MessageSquare size={20} />
                <span>Макс</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => setSelectedFormat(null)}
              className="mx-auto flex items-center gap-1.5 text-sm text-[#ff6b9d] bg-[#ff6b9d]/10 px-4 py-2 rounded-full border border-[#ff6b9d]/30 hover:bg-[#ff6b9d]/20 transition-all"
            >
              <ChevronLeft size={14} />
              <span>Назад</span>
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
