// خدمات الذكاء الاصطناعي - محاكاة محلية
// يمكن استبدالها بـ OpenAI API لاحقاً

import type { Flashcard, QuizQuestion } from '@/types';

// تلخيص النص
export async function summarizeText(text: string): Promise<{ summary: string; keyPoints: string[] }> {
  // محاكاة تأخير API
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const sentences = text.split(/[.،؟!]/).filter(s => s.trim().length > 10);
  const keyPoints = sentences.slice(0, Math.min(5, sentences.length)).map(s => s.trim());
  
  // إنشاء ملخص بسيط
  const words = text.split(/\s+/);
  const summaryLength = Math.min(100, Math.floor(words.length * 0.3));
  const summary = words.slice(0, summaryLength).join(' ') + '...';
  
  return {
    summary: `📝 ملخص المحتوى:\n${summary}\n\nيتناول هذا النص عدة نقاط مهمة تتعلق بالموضوع المطروح. تم استخراج الأفكار الرئيسية وتنظيمها بشكل يسهل المراجعة والفهم.`,
    keyPoints: keyPoints.length > 0 ? keyPoints : ['لم يتم العثور على نقاط رئيسية كافية'],
  };
}

// إنشاء بطاقات مراجعة
export async function generateFlashcards(text: string, contentId: string): Promise<Omit<Flashcard, 'id'>[]> {
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const sentences = text.split(/[.،؟!]/).filter(s => s.trim().length > 15);
  const cards: Omit<Flashcard, 'id'>[] = [];
  
  // إنشاء بطاقات من الجمل
  for (let i = 0; i < Math.min(8, sentences.length); i++) {
    const sentence = sentences[i].trim();
    const words = sentence.split(/\s+/);
    
    if (words.length >= 5) {
      // إنشاء سؤال من الجملة
      const questionWords = words.slice(0, Math.floor(words.length * 0.6));
      cards.push({
        contentId,
        front: `ما هو المقصود بـ: "${questionWords.join(' ')}..."؟`,
        back: sentence,
        reviewed: false,
        mastered: false,
        reviewCount: 0,
      });
    }
  }
  
  // إضافة بطاقات افتراضية إذا لم يكن هناك ما يكفي
  if (cards.length < 3) {
    cards.push(
      {
        contentId,
        front: 'ما هي الفكرة الرئيسية في هذا الدرس؟',
        back: 'راجع الملخص للحصول على الفكرة الرئيسية',
        reviewed: false,
        mastered: false,
        reviewCount: 0,
      },
      {
        contentId,
        front: 'اذكر ثلاث نقاط مهمة من الدرس',
        back: 'راجع النقاط الرئيسية المستخرجة',
        reviewed: false,
        mastered: false,
        reviewCount: 0,
      }
    );
  }
  
  return cards;
}

// إنشاء أسئلة اختبار
export async function generateQuizQuestions(text: string, contentId: string): Promise<QuizQuestion[]> {
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const sentences = text.split(/[.،؟!]/).filter(s => s.trim().length > 20);
  const questions: QuizQuestion[] = [];
  
  // إنشاء أسئلة اختيار من متعدد
  for (let i = 0; i < Math.min(4, sentences.length); i++) {
    const sentence = sentences[i].trim();
    questions.push({
      id: `q-${i}-${Date.now()}`,
      contentId,
      question: `أي من التالي صحيح بخصوص: "${sentence.substring(0, 50)}..."؟`,
      type: 'multiple-choice',
      options: [
        sentence.substring(0, 60) + (sentence.length > 60 ? '...' : ''),
        'هذه الإجابة غير صحيحة',
        'لا علاقة لها بالموضوع',
        'جميع ما سبق خاطئ',
      ],
      correctAnswer: sentence.substring(0, 60) + (sentence.length > 60 ? '...' : ''),
      explanation: 'الإجابة الصحيحة مستخرجة من النص الأصلي',
    });
  }
  
  // إضافة أسئلة صح وخطأ
  for (let i = 0; i < Math.min(3, sentences.length); i++) {
    questions.push({
      id: `tf-${i}-${Date.now()}`,
      contentId,
      question: `صح أم خطأ: "${sentences[i].trim().substring(0, 80)}..."`,
      type: 'true-false',
      correctAnswer: true,
      explanation: 'هذه العبارة صحيحة وفقاً للنص',
    });
  }
  
  return questions;
}

// المساعد الذكي للدردشة
export async function chatWithAI(message: string, context?: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const lowerMessage = message.toLowerCase();
  
  // ردود ذكية بناءً على السؤال
  if (lowerMessage.includes('شرح') || lowerMessage.includes('اشرح')) {
    return `بالتأكيد! 📚\n\nدعني أشرح لك هذا الموضوع بطريقة مبسطة:\n\n${context ? `بناءً على المحتوى الذي أدخلته، يمكنني القول أن الموضوع يتناول عدة جوانب مهمة. حاول التركيز على الأفكار الرئيسية وربطها ببعضها.` : 'يرجى إدخال محتوى أولاً حتى أتمكن من مساعدتك بشكل أفضل.'}\n\n💡 نصيحة: حاول تقسيم المعلومات إلى أجزاء صغيرة لتسهيل الفهم.`;
  }
  
  if (lowerMessage.includes('مثال') || lowerMessage.includes('أمثلة')) {
    return `إليك بعض الأمثلة التوضيحية: 🎯\n\n1. المثال الأول: تخيل أنك تحاول فهم مفهوم جديد...\n2. المثال الثاني: لنفترض أن لديك مشكلة تحتاج حلاً...\n3. المثال الثالث: في الحياة اليومية، نرى هذا عندما...\n\n✨ الأمثلة تساعد على ترسيخ المعلومات في الذاكرة!`;
  }
  
  if (lowerMessage.includes('نصيحة') || lowerMessage.includes('نصائح')) {
    return `إليك بعض النصائح للمذاكرة الفعالة: 🌟\n\n📌 قسّم وقت المذاكرة إلى فترات قصيرة (25 دقيقة)\n📌 استخدم البطاقات التعليمية للمراجعة\n📌 اختبر نفسك بانتظام\n📌 اشرح ما تعلمته لشخص آخر\n📌 احصل على قسط كافٍ من النوم\n\n💪 استمر في العمل الجاد!`;
  }
  
  if (lowerMessage.includes('مساعدة') || lowerMessage.includes('ساعدني')) {
    return `أنا هنا لمساعدتك! 🤝\n\nيمكنني مساعدتك في:\n\n✅ شرح المفاهيم الصعبة\n✅ إعطاء أمثلة توضيحية\n✅ تقديم نصائح للمذاكرة\n✅ الإجابة على أسئلتك\n\nما الذي تحتاج مساعدة فيه؟`;
  }
  
  // رد افتراضي
  return `شكراً على سؤالك! 😊\n\n${message.length > 20 ? 'هذا سؤال جيد. ' : ''}دعني أفكر في أفضل طريقة لمساعدتك...\n\nبناءً على ما ذكرته، أنصحك بـ:\n1. مراجعة المحتوى الأساسي أولاً\n2. التركيز على النقاط الرئيسية\n3. استخدام البطاقات التعليمية للتذكر\n\nهل تريد مني توضيح شيء محدد؟ 🎓`;
}
