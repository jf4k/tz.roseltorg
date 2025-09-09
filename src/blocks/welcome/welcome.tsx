import { useState } from 'react';
import Sender from '@ui/sender';
import { HardHat, Package, PencilRuler } from 'lucide-react';
import cn from 'classnames';

type Props = {
  className?: string;
  showTips?: boolean;
  onSubmit: (text: string) => void;
};

const cards = [
  {
    title: 'Товар',
    desc: 'Название, параметры, количество и информация о поставке',
    icon: Package,
  },
  {
    title: 'Услуга',
    desc: 'Тип услуги, объем работ, сроки и квалификационные требования',
    icon: PencilRuler,
  },
  {
    title: 'Работа',
    desc: 'Объект, виды работ, материалы и технические решения',
    icon: HardHat,
  },
];

// const tips0 = [
//   'Канцелярские товары и расходные материалы для офиса',
//   'Программное обеспечение для ведения бухгалтерского учета',
//   'Медицинское оборудование для кардиологического отделения',
//   'Серверное оборудование Dell с гарантией 3 года',

//   'Информационная безопасность учреждения с проведением аудита',
//   'Разработка системы электронного документооборота в организации',
//   'Техническое обслуживание компьютерной техники на 12 месяцев',
//   'Проведение аудита финансово-хозяйственной деятельности за 2024 год',

//   'Строительство административного комплекса площадью 5000 кв.м',
//   'Капитальный ремонт здания администрации с заменой инженерных систем',
//   'Строительство детского сада на 150 мест с благоустройством территории',
//   'Реконструкция спортивного комплекса с модернизацией оборудования и систем',
// ];

const tips = [
  'Поставка серверного оборудования с техническим обслуживанием на 3 года',
  'Комплексные услуги по информационной безопасности учреждения',
  'Строительство многофункционального административного комплекса площадью 5000 кв.м',
  'Модернизация системы видеонаблюдения с интеграцией СКУД',
  'Профессиональная разработка защищенной информационной системы документооборота',
  'Поставка офисной мебели для административных помещений на 150 рабочих мест',
  'Услуги клининга производственных и офисных помещений на 12 месяцев',
  'Капитальный ремонт кровли производственного корпуса площадью 2500 кв.м',
  'Поставка и установка системы кондиционирования для серверной комнаты',
  'Разработка мобильного приложения для внутреннего документооборота',
  'Поставка медицинского оборудования для диагностического центра',
  'Услуги охраны объекта с установкой систем безопасности',
  'Благоустройство прилегающей территории с устройством парковки',
  'Поставка автотранспорта для служебных нужд предприятия',
  'Аудит информационной безопасности с разработкой рекомендаций',
];

const Welcome = ({ onSubmit, className, showTips = true }: Props) => {
  const [text, setText] = useState<string>('');

  const handleSubmit = () => {
    if (!text.trim().length) return;
    onSubmit(text);
  };

  return (
    <div className={cn('full flex-1 flex flex-col center bg-white overflow-auto', className)}>
      <div className='flex items-center justify-center flex-col mx-6 h-full'>
        <div className='flex flex-col w-full max-w-[var(--max-width-welcome)] px-3.5 gap-12'>
          <div className='flex flex-col gap-3.5'>
            <h1 className='text-6xl font-bold text-center leading-tight'>
              Создайте техническое задание
            </h1>

            <h2 className='text-2xl font-medium text-center leading-tight'>
              Генератор технических заданий для закупок товаров, услуг и работ
            </h2>
          </div>

          <div className='w-full flex flex-col md:flex-row b justify-center text-center gap-4.5'>
            {cards.map((card) => (
              <div
                key={card.title}
                className='flex flex-col b-1 items-center flex-1 py-6.5 px-3 bg-[var(--color-light)] rounded-md cursor-default'
              >
                <card.icon className='size-10 p-2.5 bg-[var(--color-filled)] color-[var(--color-primary)] rounded-md center' />
                <h5 className='text-xl font-medium leading-tight m-2.5'>{card.title}</h5>

                <p className='m-0 leading-tight px-5%'>{card.desc}</p>
              </div>
            ))}
          </div>

          <div className='flex flex-col gap-3'>
            <Sender
              text={text}
              placeholder='Опишите объект закупки...'
              setText={setText}
              onSubmit={handleSubmit}
              size='lg'
              focusOnMount
            />

            {showTips && (
              <div className='w-full overflow-x-auto scrollbar-hidden'>
                <div className='flex gap-4 pb-2'>
                  {tips.map((tip) => (
                    <div
                      key={tip}
                      onClick={() => setText(tip)}
                      className='flex-shrink-0 b-1 b-[var(--color-border)] rounded-md p-3 text-sm text-[var(--color-muted)] hover:text-[var(--color-text)] cursor-pointer transition-colors whitespace-nowrap'
                    >
                      {tip}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className='absolute bottom-6 w-full text-center text-[var(--color-muted)] text-xs'>
        Сгенерированное ТЗ рекомендуется проверить на соответствие требованиям
      </div>
    </div>
  );
};

export default Welcome;
