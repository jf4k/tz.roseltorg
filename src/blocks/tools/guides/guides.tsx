import React, { useState } from 'react';
import { Modal, Dropdown, Button } from 'antd';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GUIDE_SECTIONS } from './constants';
import Section from './section';

const SECTIONS = [
  { id: 'introduction', title: GUIDE_SECTIONS.introduction.title },
  { id: 'description', title: GUIDE_SECTIONS.description.title },
  { id: 'generation', title: GUIDE_SECTIONS.generation.title },
  { id: 'characteristics', title: GUIDE_SECTIONS.characteristics.title },
  { id: 'chapters', title: GUIDE_SECTIONS.chapters.title },
  { id: 'specification', title: GUIDE_SECTIONS.specification.title },
  { id: 'history', title: GUIDE_SECTIONS.history.title },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  section: SectionId;
  onSectionChange?: (section: SectionId) => void;
}

function GuideModal({ isOpen, onClose, section, onSectionChange }: GuideModalProps) {
  const currentIndex = SECTIONS.findIndex((s) => s.id === section);
  const currentSection = SECTIONS[currentIndex];
  const sectionData = GUIDE_SECTIONS[section];

  const handlePrevious = () => {
    if (currentIndex > 0 && onSectionChange) {
      onSectionChange(SECTIONS[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (currentIndex < SECTIONS.length - 1 && onSectionChange) {
      onSectionChange(SECTIONS[currentIndex + 1].id);
    }
  };

  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      title={currentSection?.title}
      footer={null}
      width={700}
      className='guide-modal'
    >
      <div className='max-h-96vh overflow-y-auto'>
        <Section data={sectionData} />
      </div>

      {/* Navigation Footer */}
      <div className='border-t bg-gray-50 px-6 py-4 -mx-6 -mb-6 mt-6 flex items-center justify-between relative w-full'>
        <Button
          type='text'
          size='small'
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className='flex items-center gap-2'
        >
          <ChevronLeft className='w-4 h-4' />
          {currentIndex > 0 && (
            <span className='hidden sm:inline'>{SECTIONS[currentIndex - 1].title}</span>
          )}
        </Button>

        <div className='flex items-center gap-2 absolute left-1/2 -translate-x-1/2'>
          <span className='text-sm text-gray-600'>
            {currentIndex + 1} из {SECTIONS.length}
          </span>
        </div>

        <Button
          type='text'
          size='small'
          onClick={handleNext}
          disabled={currentIndex === SECTIONS.length - 1}
          className='flex items-center gap-2'
        >
          {currentIndex < SECTIONS.length - 1 && (
            <span className='hidden sm:inline'>{SECTIONS[currentIndex + 1].title}</span>
          )}
          <ChevronRight className='w-4 h-4' />
        </Button>
      </div>
    </Modal>
  );
}

type GuidesProps = {
  children: React.ReactNode;
};

export function Guides({ children }: GuidesProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState<SectionId>('introduction');

  const handleMenuClick = ({ key }: { key: string }) => {
    setCurrentSection(key as SectionId);
    setIsOpen(true);
  };

  const menuItems = SECTIONS.map((section) => ({
    key: section.id,
    label: section.title,
  }));

  return (
    <>
      <Dropdown
        menu={{ items: menuItems, onClick: handleMenuClick }}
        trigger={['click']}
        placement='bottomRight'
      >
        {children}
      </Dropdown>

      <GuideModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        section={currentSection}
        onSectionChange={setCurrentSection}
      />
    </>
  );
}

export default Guides;
