/* Kavya Labs - Interactive Capabilities Script */

// Mock database for pre-defined prompt translations
const translationDb = {
  investor: {
    en: "We are launching our AI demo in Bengaluru next week! Please send the invitation to all seed investors.",
    hi: "हम अगले हफ्ते बेंगलुरु में अपने एआई डेमो का शुभारंभ कर रहे हैं! कृपया सभी सीड निवेशकों को निमंत्रण भेजें।",
    kn: "ನಾವು ಮುಂದಿನ ವಾರ ಬೆಂಗಳೂರಿನಲ್ಲಿ ನಮ್ಮ ಎಐ ಡೆಮೊವನ್ನು ಪ್ರಾರಂಭಿಸುತ್ತಿದ್ದೇವೆ! ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಸೀಡ್ ಹೂಡಿಕೆದಾರರಿಗೆ ಆಹ್ವಾನವನ್ನು ಕಳುಹಿಸಿ.",
    ta: "அடுத்த வாரம் பெங்களூரில் எங்களது ஏஐ டெமோவை அறிமுகப்படுத்துகிறோம்! தயவுசெய்து அனைத்து விதை முதலீட்டாளர்களுக்கும் அழைப்பை அனுப்பவும்.",
    te: "మేము వచ్చే వారం బెంగళూరులో మా ఏఐ డెమోను ప్రారంభించబోతున్నాము! దయచేసి సీడ్ ఇన్వెస్టర్లందరికీ ఆహ్వానాన్ని పంపండి.",
    mr: "आम्ही पुढच्या आठवड्यात बंगलोरमध्ये आमच्या एआय डेमो लाँच करत आहोत! कृपया सर्व सीड गुंतवणूकदारांना आमंत्रण पाठवा.",
    bn: "আমরা আগামী সপ্তাহে বেঙ্গালুরুতে আমাদের এআই ডেমো চালু করছি! অনুগ্রহ করে সব সীড বিনিয়োগকারীদের আমন্ত্রণ পাঠান।"
  },
  dev: {
    en: "Welcome to Kavya Labs support. How can I help you set up API keys for your mobile application?",
    hi: "काव्या लैब्स सहायता में आपका स्वागत है। आपके मोबाइल एप्लिकेशन के लिए एपीआई कुंजी सेट करने में मैं आपकी कैसे मदद कर सकता हूँ?",
    kn: "ಕಾವ್ಯ ಲ್ಯಾಬ್ಸ್ ಬೆಂಬಲಕ್ಕೆ ಸುಸ್ವಾಗತ. ನಿಮ್ಮ ಮೊಬೈಲ್ ಅಪ್ಲಿಕೇಶನ್‌ಗಾಗಿ ಎಪಿಐ ಕೀಗಳನ್ನು ಹೊಂದಿಸಲು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
    ta: "காவ்யா லேப்ஸ் ஆதரவிற்கு உங்களை வரவேர்கிறோம். உங்கள் மொபைல் பயன்பாட்டிற்கான ஏபிஐ விசைகளை அமைக்க நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?",
    te: "కావ్య ల్యాబ్స్ సపోర్ట్‌కి స్వాగతం. మీ మొబైల్ అప్లికేషన్ కోసం ఏపీఐ కీలను సెటప్ చేయడంలో నేను మీకు ఎలా సహాయపడగలను?",
    mr: "काव्या लॅब्स सपोर्टमध्ये आपले स्वागत आहे. आपल्या मोबाईल ऍप्लिकेशनसाठी एपीआय की सेट करण्यात मी आपल्याला कशी मदत करू शकतो?",
    bn: "কাব্য ল্যাবস সহায়তায় আপনাকে স্বাগত। আপনার মোবাইল অ্যাপ্লিকেশনের জন্য কীভাবে আমি এপিআই কী সেট আপ করতে সাহায্য করতে পারি?"
  },
  delivery: {
    en: "Your parcel is delayed at the central warehouse due to heavy monsoon rains in Karnataka. It will arrive shortly.",
    hi: "कर्नाटक में भारी मानसूनी बारिश के कारण आपका पार्सल केंद्रीय गोदाम में देरी से चल रहा है। यह जल्द ही पहुंच जाएगा।",
    kn: "ಕರ್ನಾಟಕದಲ್ಲಿ ಭಾರಿ ಮಾನ್ಸೂನ್ ಮಳೆಯಿಂದಾಗಿ ನಿಮ್ಮ ಪಾರ್ಸೆಲ್ ಕೇಂದ್ರ ಗೋದಾಮಿನಲ್ಲಿ ವಿಳಂಬವಾಗಿದೆ. ಇದು ಶೀಘ್ರದಲ್ಲೇ ತಲುಪಲಿದೆ.",
    ta: "கர்நாடகாவில் பெய்த பலத்த பருவமழை காரணமாக உங்கள் பார்சல் மத்திய கிடங்கில் தாமதமாகியுள்ளது. விரைவில் வந்துவிடும்.",
    te: "కర్ణాటకలో భారీ రుతుపవనాల వర్షాల కారణంగా మీ పార్శిల్ కేంద్రీయ గిడ్డంగిలో ఆలస్యమైంది. ఇది త్వరలోనే చేరుకుంటుంది.",
    mr: "कर्नाटकातील मुसळधार मान्सूनच्या पावसामुळे तुमचे पार्सल केंद्रीय गोदामात रखडले आहे. ते लवकरच येईल.",
    bn: "কর্ণাটকে ভারী বর্ষার কারণে আপনার পার্সেল কেন্দ্রীয় গুদামে বিলম্বিত হয়েছে। এটি খুব শীঘ্রই পৌঁছে যাবে।"
  }
};

// Fallback/Custom Translation generator for demo realism
const customFallback = {
  hi: "यह काव्या लैब्स के कस्टम इनपुट इंजन द्वारा अनुवादित एक प्रदर्शन पाठ है।",
  kn: "ಇದು ಕಾವ್ಯ ಲ್ಯಾಬ್ಸ್ ಕಸ್ಟಮ್ ಇನ್‌ಪುಟ್ ಎಂಜಿನ್‌ನಿಂದ ಅನುವಾದಿಸಲಾದ ಪ್ರದರ್ಶನ ಪಠ್ಯವಾಗಿದೆ.",
  ta: "இது காவ்யா லேப்ஸ் தனிப்பயன் உள்ளீட்டு இயந்திரத்தால் மொழிபெயர்க்கப்பட்ட ஒரு விளக்கக் உரையாகும்.",
  te: "ఇది కావ్య ల్యాబ్స్ అనుకూల ఇన్‌పుట్ ఇంజిన్ ద్వారా అనువదించబడిన ప్రదర్శన వచనం.",
  mr: "हे काव्या लॅब्सच्या सानुकूल इनपुट इंजिनद्वारे भाषांतरित केलेले प्रदर्शन मजकूर आहे.",
  bn: "এটি কাব্য ল্যাবস কাস্টম ইনপুট ইঞ্জিন দ্বারা অনুবাদিত একটি প্রদর্শন পাঠ্য।"
};

document.addEventListener("DOMContentLoaded", () => {
  
  // --- Mobile Navigation Menu ---
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNavPanel = document.getElementById("mobile-nav-panel");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  if (mobileMenuBtn && mobileNavPanel) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenuBtn.classList.toggle("active");
      mobileNavPanel.classList.toggle("active");
    });

    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileMenuBtn.classList.remove("active");
        mobileNavPanel.classList.remove("active");
      });
    });
  }

  // --- Waitlist Modal Action ---
  const waitlistTriggers = document.querySelectorAll(".btn-waitlist-trigger");
  const waitlistModal = document.getElementById("waitlist-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalForm = document.getElementById("waitlist-form-modal");
  const mainForm = document.getElementById("waitlist-form-main");
  const modalFeedback = document.getElementById("modal-feedback-msg");
  const mainFeedback = document.getElementById("form-feedback-msg");

  const openModal = () => {
    if (waitlistModal) {
      waitlistModal.classList.add("active");
      document.body.style.overflow = "hidden"; // Disable background scrolling
    }
  };

  const closeModal = () => {
    if (waitlistModal) {
      waitlistModal.classList.remove("active");
      document.body.style.overflow = "auto"; // Re-enable background scrolling
      // Reset form messages
      if (modalFeedback) modalFeedback.textContent = "";
      if (modalForm) modalForm.reset();
    }
  };

  waitlistTriggers.forEach(trigger => trigger.addEventListener("click", openModal));
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  
  // Close modal when clicking backdrop
  if (waitlistModal) {
    waitlistModal.addEventListener("click", (e) => {
      if (e.target === waitlistModal) closeModal();
    });
  }

  // Form Submissions Simulated
  if (modalForm) {
    modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const submitBtn = modalForm.querySelector("button[type='submit']");
      const originalText = submitBtn.textContent;
      
      submitBtn.disabled = true;
      submitBtn.textContent = "Verifying details...";

      setTimeout(() => {
        submitBtn.textContent = "Joining waitlist...";
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          
          if (modalFeedback) {
            modalFeedback.className = "form-feedback success text-center mt-2";
            modalFeedback.textContent = "Success! You are #1,842 on the waitlist.";
          }

          setTimeout(() => {
            closeModal();
          }, 1500);
        }, 1000);
      }, 800);
    });
  }

  if (mainForm) {
    mainForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("waitlist-email");
      const submitBtn = mainForm.querySelector("button[type='submit']");
      const originalText = submitBtn.textContent;

      submitBtn.disabled = true;
      submitBtn.textContent = "...";

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        if (mainFeedback) {
          mainFeedback.className = "form-feedback success";
          mainFeedback.textContent = "Spot reserved! Welcome to Kavya Labs.";
          emailInput.value = "";
        }
      }, 1200);
    });
  }


  // --- Interactive AI Translation Playground ---
  const sampleChips = document.querySelectorAll(".sample-chip");
  const langChips = document.querySelectorAll(".lang-chip");
  const pgInput = document.getElementById("playground-input");
  const pgOutput = document.getElementById("playground-output");
  const pgOutputTrans = document.getElementById("playground-output-translation");
  const translateBtn = document.getElementById("translate-btn");
  const outputContainer = document.querySelector(".playground-output-container");
  const latencyDisplay = document.getElementById("telemetry-latency");
  const speedDisplay = document.getElementById("telemetry-speed");

  let activePromptType = "investor"; // investor, dev, delivery, or custom
  let activeLang = "hi"; // hi, kn, ta, te, mr, bn

  // Handle click on sample chips
  sampleChips.forEach(chip => {
    chip.addEventListener("click", () => {
      sampleChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      
      const newPromptText = chip.getAttribute("data-prompt");
      pgInput.value = newPromptText;
      
      // Map prompt button text to type key
      if (newPromptText.includes("investor")) activePromptType = "investor";
      else if (newPromptText.includes("support")) activePromptType = "dev";
      else activePromptType = "delivery";

      runTranslationMock();
    });
  });

  // Handle click on language chips
  langChips.forEach(chip => {
    chip.addEventListener("click", () => {
      langChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      
      activeLang = chip.getAttribute("data-lang");
      runTranslationMock();
    });
  });

  // Custom text triggers
  pgInput.addEventListener("input", () => {
    // If input matches predefined sample exactly, preserve type, else set to custom
    const currentVal = pgInput.value.trim();
    let foundMatch = false;

    for (let key in translationDb) {
      if (translationDb[key].en.trim() === currentVal) {
        activePromptType = key;
        foundMatch = true;
        
        // Match chip selection
        sampleChips.forEach(c => {
          if (c.getAttribute("data-prompt").trim() === currentVal) c.classList.add("active");
          else c.classList.remove("active");
        });
        break;
      }
    }

    if (!foundMatch) {
      activePromptType = "custom";
      sampleChips.forEach(c => c.classList.remove("active"));
    }
  });

  // Action button click
  if (translateBtn) {
    translateBtn.addEventListener("click", () => {
      runTranslationMock();
    });
  }

  // Typewriter effect function
  const typeWriter = (element, text, delay = 15) => {
    element.textContent = "";
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(timer);
      }
    }, delay);
  };

  // Main translation mockup simulator
  function runTranslationMock() {
    const inputText = pgInput.value.trim();
    if (!inputText) return;

    // Show processing indicator
    if (outputContainer) {
      outputContainer.classList.add("translating");
    }

    // Randomize live latency and speed telemetry values to feel genuine
    const latVal = Math.floor(Math.random() * 28) + 16; // 16ms - 44ms
    const speedVal = Math.floor(Math.random() * 40) + 95; // 95 - 134 tok/s
    
    // Simulate API delay
    setTimeout(() => {
      if (outputContainer) {
        outputContainer.classList.remove("translating");
      }

      // Update telemetry text
      if (latencyDisplay) latencyDisplay.textContent = `Latency: ${latVal}ms`;
      if (speedDisplay) speedDisplay.textContent = `${speedVal} tok/s`;

      // Set input preview box
      pgOutput.textContent = inputText;

      // Extract translation
      let translationResult = "";
      if (activePromptType === "custom") {
        // Simple custom text helper. Outputs the custom fallback with a slice of the input
        const customTail = inputText.length > 25 ? inputText.substring(0, 22) + "..." : inputText;
        translationResult = `${customFallback[activeLang]} ["${customTail}"]`;
      } else {
        translationResult = translationDb[activePromptType][activeLang];
      }

      // Render with typewriter flow
      typeWriter(pgOutputTrans, translationResult, 12);

    }, 600);
  }

  // Initial translation execution on page load
  if (pgInput) {
    pgInput.value = translationDb.investor.en;
    runTranslationMock();
  }


  // --- Developer Section Code Widget Tabs ---
  const terminalTabs = document.querySelectorAll(".terminal-tab");
  const codeBlocks = document.querySelectorAll(".code-block");
  const copyBtn = document.getElementById("btn-copy-code");

  terminalTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      terminalTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const selectedLang = tab.getAttribute("data-lang");
      codeBlocks.forEach(block => {
        if (block.id === `code-${selectedLang}`) block.classList.add("active");
        else block.classList.remove("active");
      });
    });
  });

  // Copy code to clipboard
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const activeBlock = document.querySelector(".code-block.active");
      if (activeBlock) {
        // Read text, clean line breaks
        const codeText = activeBlock.textContent.trim();
        
        navigator.clipboard.writeText(codeText).then(() => {
          const originalLabel = copyBtn.textContent;
          copyBtn.textContent = "Copied!";
          
          setTimeout(() => {
            copyBtn.textContent = originalLabel;
          }, 2000);
        }).catch(err => {
          console.error("Clipboard copy failed:", err);
        });
      }
    });
  }

});
