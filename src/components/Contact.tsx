import { useLanguage } from '../context/LanguageContext';
import FadeIn from './FadeIn';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 lg:gap-24">
        
        <FadeIn direction="right" className="max-w-xl">
          <div className="w-16 h-1 bg-stone-900 mb-8 rounded-full"></div>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">
            {t.contact.headingLine1}{' '}
            {t.contact.headingLine2}
          </h2>
          <p className="text-lg text-stone-500 mb-8 leading-relaxed">
            {t.contact.subtitle}
          </p>
          
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-stone-900">{t.contact.emailLabel}</h4>
              <a href="mailto:catherine.cabangunayva@gmail.com" className="text-stone-500 hover:text-stone-900 transition-colors">
                catherine.cabangunayva@gmail.com
              </a>
            </div>

            <div>
              <h4 className="font-medium text-stone-900">
                <a 
                  href="https://www.linkedin.com/in/liuqing-va-virtualassistant-adminsupportleadgenerationsmmbookkeepingecommerceproductlister/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-stone-600 transition-colors inline-flex items-center gap-1.5"
                >
                  {t.contact.linkedinLabel}
                </a>
              </h4>
              <a 
                href="https://www.linkedin.com/in/liuqing-va-virtualassistant-adminsupportleadgenerationsmmbookkeepingecommerceproductlister/"
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-stone-500 hover:text-stone-900 transition-colors block text-sm"
              >
                {t.contact.linkedinAction}
              </a>
            </div>

            <div>
              <h4 className="font-medium text-stone-900">{t.contact.teamsLabel}</h4>
              <a 
                href="https://teams.microsoft.com/l/chat/0/0?users=catherine.cabangunayva@gmail.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-stone-500 hover:text-stone-900 transition-colors block"
              >
                Catherine Cabangunay (catherine.cabangunayva@gmail.com) 💬
              </a>
            </div>
          </div>
        </FadeIn>

        <FadeIn
          delay={150}
          className="bg-stone-50 p-4 md:p-8 rounded-3xl border border-stone-100 flex flex-col items-center justify-center min-h-[600px]"
        >
          <iframe
            id="JotFormIFrame-261186538095465"
            title={t.contact.formTitle}
            allow="geolocation; microphone; camera; fullscreen"
            src="https://form.jotform.com/261186538095465"
            className="w-full h-[900px] md:h-[950px] border-none rounded-xl"
            scrolling="yes"
          >
          </iframe>
        </FadeIn>

      </div>
    </section>
  );
}
