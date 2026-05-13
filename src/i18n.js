import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation resources
const resources = {
  en: {
    translation: {

      // Navigation
      nav: {
        home: "Home",
        about: "About",
        products: "Products",
        cart: "Cart"
      },
      // Homepage
      home: {
        hero: {
          title: "Smart Shower Technology",
          subtitle: "Automatically maintains optimal water temperature using AI technology. Safe, worry-free showering for children, elderly, and all family members.",
          exploreProducts: "Explore Products",
          learnMore: "Learn More"
        },
        stats: {
          familiesJoined: "Families Already Joined",
          comingSoon: "In stock...",
          getEarlyOff: "Get 35% Off"
        },
        features: {
          title: "Advanced Technology for Your Safety",
          subtitle: "Mazboota's smart thermometer uses cutting-edge AI to monitor and control water temperature, ensuring your family's safety and comfort with every shower.",
          autoRegulation: "Automatic temperature regulation",
          preventBurns: "Prevents burns and cold shocks",
          easyInstallation: "Easy installation on existing faucets",
          aiPowered: "AI-powered smart technology",
          realTimeMonitoring: "Real-time monitoring and alerts",
          familyFriendly: "Family-friendly design",
          feature1: {
            title: "Real-time Temperature Monitoring",
            description: "Continuously monitors water temperature to prevent sudden changes and ensure optimal comfort."
          },
          feature2: {
            title: "AI-Powered Safety",
            description: "Uses artificial intelligence to prevent burns and cold shocks, protecting your family."
          },
          feature3: {
            title: "Smart Integration",
            description: "Easy installation on existing faucets without replacement, seamlessly integrating with your home."
          },
          feature4: {
            title: "Family Protection",
            description: "Specially designed for children and elderly safety, ensuring peace of mind for all family members."
          }
        },
        benefits: {
          title: "Advanced Technology for Your Safety",
          subtitle: "Mazboota's smart thermometer uses cutting-edge AI to monitor and control water temperature, ensuring your family's safety and comfort with every shower.",
          aiTitle: "Powered Technology",
          aiDescription: "Our intelligent system learns your preferences and automatically adjusts to provide the perfect shower experience every time."
        },
        cta: {
          title: "Ready to Transform Your Shower Experience?",
          subtitle: "Join over 150 families who have already discovered the future of safe, smart showering.",
          shopNow: "Shop Now"
        }
      },
      // About page
      about: {
        hero: {
          title: "About Mazboota",
          subtitle: "Pioneering smart shower technology to protect families worldwide"
        },
        mission: {
          title: "Our Mission",
          content: "At Mazboota, we believe that every family deserves a safe and comfortable shower experience. Our mission is to revolutionize bathroom safety through innovative AI-powered technology that prevents temperature-related accidents and ensures optimal comfort for users of all ages.",
          subcontent: "We believe that technology should serve humanity by making everyday activities safer, more comfortable, and more enjoyable.Our smart thermometer represents this philosophy by protecting families from temperature- related accidents while providing the perfect shower experience.",
        },
        story: {
          title: "Our Story",
          content: "Founded by a team of engineers and safety experts, Mazboota emerged from a simple yet powerful idea: using artificial intelligence to make everyday activities safer for families. After witnessing numerous incidents of scalding and temperature shock in bathrooms, our founders dedicated themselves to creating a solution that would protect the most vulnerable members of our families - children and the elderly."
        },
        values: {
          title: "Our Values",
          subtitle: "These core values guide everything we do, from product development to customer service.",
          safety: {
            title: "Safety First",
            description: "Every product we design prioritizes the safety and well-being of your family members."
          },
          innovation: {
            title: "Innovation",
            description: "We leverage cutting-edge AI and IoT technology to create smarter, more intuitive products."
          },
          accessibility: {
            title: "Accessibility",
            description: "Our solutions are designed to be easy to install and use for everyone, regardless of technical expertise."
          },
          quality: {
            title: "Quality",
            description: "We uphold top quality in developing, testing, and making our products."
          },

        },
        stats: {
          Families: {
            label: "Families Protected",
            number: "150+"
          },
          Safety: {
            label: "Safety Rating",
            number: "99.9%",
            Monitoring: {
              label: "Monitoring",
              number: "24/7"
            },
            Technology: {
              label: "Powered Technology",
              number: "AI"
            },

          },




        },
        technology: {
          title: "The Technology Behind Mazboota",
          content: "Our smart thermometer uses advanced artificial intelligence algorithms to continuously monitor water temperature and predict potential hazards before they occur. The system learns from usage patterns and environmental factors to provide personalized protection.",
          features: [
            {
              title: "Real-time Monitoring",
              description: "Continuous temperature tracking with instant response to changes"
            },
            {
              title: "Predictive AI",
              description: "Machine learning algorithms that anticipate and prevent temperature hazards"
            },
            {
              title: "Easy Integration",
              description: "Simple installation on existing faucets without major modifications"
            }
          ]
        },
        globalImpact: {
          globalImpactTitle: "Global Impact",
          globalImpactDescription: "Our technology is designed to make a positive impact on families worldwide, bringing safety and comfort to homes across different cultures and climates."
        },
        teamSection: {
          title: "Built by Experts, Designed for Families",
          description: "Our team combines expertise in artificial intelligence, hardware engineering, and user experience design to create products that truly make a difference in people's lives."
        },
      },
      // Products page
      products: {
        hero: {
          title: "Our Products",
          subtitle: "Discover our range of smart shower devices designed to enhance your bathing experience with cutting-edge AI technology and uncompromising safety features."
        },
        smartTechnology: {
          title: "Smart Shower Technology",
          subtitle: "Each product is carefully engineered to provide the highest level of safety and comfort for your family."
        },
        whyChoose: {
          title: "Why Choose Mazboota Products?",
          subtitle: "Our products stand out with advanced features designed specifically for family safety and comfort.",
          advancedSafety: {
            title: "Advanced Safety",
            description: "AI-powered protection against burns and cold shocks, specially designed for children and elderly safety."
          },
          preciseControl: {
            title: "Precise Control",
            description: "Real-time temperature monitoring and automatic adjustment for the perfect shower experience every time."
          },
          easyInstallation: {
            title: "Easy Installation",
            description: "Simple setup on existing faucets without replacement, compatible with most standard shower systems."
          }
        },
        cta: {
          title: "Ready to Upgrade Your Shower?",
          subtitle: "Join the growing community of families who have made their showers safer and smarter with Mazboota.",
          learnMore: "Learn More About Our Technology"
        }
      },
      productCatalog: {
        smartThermometerPro: {
          name: "Mazboota Thermo X – Smart Digital Bath Thermometer",
          description: "Mazboota Thermo X is a next-generation, self-powered digital bath thermometer designed to protect your family from sudden temperature changes, burns, and cold shocks. It monitors real-time water temperature and shower duration automatically — with no batteries, no charging, and no maintenance.",
          shortDescription: "battery-free smart shower thermometer with instant temperature display and safety alerts.",
          price: 975,
          originalPrice: 1500,
          features: [
            "AI-Powered Temperature Control",
            "Real-time Monitoring",
            "Family Safety Protection",
            "Easy Installation",
            "Smart Home Integration",
            "Mobile App Control"
          ]
        },
        smartThermoB: {
          name: "Mazboota Thermo-B – Smart Digital Bath Thermometer",
          description: "Mazboota Thermo-B is an intelligent digital bath thermometer powered by a reliable 9V battery, delivering the same safety and comfort features as Thermo X in an economical design. It instantly measures water temperature and shower duration with precision, protecting you from sudden temperature changes, burns, and cold shocks. Features automatic activation, instant high-precision temperature monitoring, smart heat alerts, built-in shower timer, and a 45° angle LED display—all without any tools or setup required.",
          shortDescription: "Battery-powered smart shower thermometer with precision temperature control and built-in timer.",
          price: 450,
          originalPrice: 800,
          features: [
            "Tool-Free Installation",
            "9V Battery Powered",
            "Precision Temperature Control",
            "Smart Safety Alerts",
            "Built-In Shower Timer",
            "45° Angle LED Display"
          ]
        }
      },
      // Product detail
      product: {
        backToProducts: "Back to Products",
        bestSeller: "Best Seller",
        inStock: "In stock",
        comingSoon: "Coming soon",
        quantity: "Quantity:",
        addToCart: "Add to Cart",
        addedToCart: "Added to Cart ✓",
        buyNow: "Buy Now",
        save: "Save",
        tabs: {
          overview: "Overview",
          specifications: "Specifications",
          installation: "Installation",
          reviews: "Reviews"
        },
        overview: {
          keyFeatures: "Key Features",
          benefits: "Benefits",

          // Feature labels (used in lists / icons)
          selfPowered: "Battery-Free, Self-Powered Operation",
          realTimeMonitoring: "Real-Time Temperature Monitoring",
          safetyAlerts: "Intelligent Safety Alert System",
          showerTimer: "Built-In Shower Timer",
          ledDisplay: "45° Angle LED Display",
          easyInstallation: "Tool-Free Installation",
          familyFriendly: "Family-Friendly & Maintenance-Free",

          // Detailed feature cards
          selfPoweredDetail: {
            title: "Battery-Free, Self-Powered Operation",
            description:
              "Powered by a built-in water-flow dynamo that generates electricity from running water. No batteries, cables, or external power required."
          },

          realTimeMonitoringDetail: {
            title: "Real-Time Temperature Monitoring",
            description:
              "High-precision temperature sensor measures water temperature instantly with ±0.5°C accuracy and responds in less than 0.5 seconds."
          },

          safetyAlertsDetail: {
            title: "Intelligent Safety Alert System",
            description:
              "Audio alerts notify users of sudden temperature changes. A continuous alarm activates when temperature drops below 20°C or exceeds 45°C."
          },

          showerTimerDetail: {
            title: "Built-In Shower Timer",
            description:
              "Automatically starts counting when water flows, helping users track shower duration and reduce unnecessary water consumption."
          },

          ledDisplayDetail: {
            title: "45° Angle LED Display",
            description:
              "Clear, transparent digital screen with a 45-degree viewing angle, easy to read from any position—even with steam or low lighting."
          },

          easyInstallationDetail: {
            title: "Tool-Free Installation",
            description:
              "Fits any standard ½-inch shower or faucet outlet. Simply attach and use—no tools or plumbing skills required."
          },

          familyFriendlyDetail: {
            title: "Family-Friendly & Maintenance-Free",
            description:
              "Fully automatic operation with no buttons or setup. Ideal for children, elderly users, and safety-conscious households."
          },

          // Benefits
          benefitsList: {
            burnProtection: "Reliable Burn & Shock Prevention",
            waterAwareness: "Better Water Awareness",
            stressFree: "Stress-Free Shower Experience",
            ecoFriendly: "Eco-Friendly Design"
          }
        },

        specifications: {
          title: "Technical Specifications",

          powerSource: "Power Source",
          powerSourceValue: "Built-in water-flow dynamo",
          powerSourceBatteryValue: "9V battery (long-lasting)",

          tempRange: "Measurement Range",
          tempRangeValue: "0°C – 100°C",

          accuracy: "Accuracy",
          accuracyValue: "±0.5°C",

          responseTime: "Response Time",
          responseTimeValue: "≤ 0.5 seconds",

          display: "Display",
          displayValue: "45° angle LED digital screen",

          alarm: "Alarm",
          alarmValue: "Audible alert for rapid change / <20°C / >45°C",

          timer: "Timer",
          timerValue: "Automatic shower duration counter",

          material: "Material",
          materialValue: "High-grade ABS plastic",

          connector: "Connector",
          connectorValue: "Universal ½-inch thread",

          installation: "Installation",
          installationValue: "Tool-free, plug & play",

          operation: "Operation",
          operationValue: "Fully automatic"
        }
        ,
        installation: {
          title: "Installation Guide",
          subtitle: "Simple setup in under 2 minutes – no tools required",

          step1: {
            title: "Preparation",
            description:
              "Make sure the shower is turned off, then unscrew the shower hose from the water outlet."
          },

          step2: {
            title: "Install the Device",
            description:
              "Attach Mazboota Thermo X directly to the water outlet (½-inch thread) and tighten it by hand until secure."
          },

          step3: {
            title: "Attach the Shower Hose",
            description:
              "Screw the shower hose onto the other side of the device and hand-tighten to ensure a secure, leak-free connection."
          },

          step4: {
            title: "Automatic Activation",
            description:
              "Turn the water on. The device powers on automatically using water flow — no batteries, no setup, no app."
          },

          step5: {
            title: "Enjoy a Safer Shower",
            description:
              "The display shows real-time water temperature and shower duration instantly, with audible alerts to protect you and your family from sudden hot or cold water changes."
          }
        }
        ,
        reviews: {
          title: "Customer Reviews",
          comingSoon: "Reviews coming soon - be the first to share your experience!",
          shareExperience: {
            title: "Share Your Experience",
            description: "We'd love to hear about your experience with our products. Contact us to share your feedback!"
          },
          joinCommunity: {
            title: "Join Our Community",
            description: "Connect with other Mazboota users and stay updated on the latest features and tips."
          }
        },
        videos: {
          title: "Product Videos",
          playVideo: "Play Video"
        },
        cta: {
          title: "Ready to Protect Your Family?",
          subtitle: "Join thousands of families who trust Mazboota for their shower safety needs.",
          orderNow: "Order Now"
        }
      },
      // Cart
      cart: {
        title: "Shopping Cart",
        empty: {
          title: "Your Cart is Empty",
          subtitle: "Looks like you haven't added any products to your cart yet.",
          continueShopping: "Continue Shopping"
        },
        item: "item",
        items: "items",
        quantity: "Qty:",
        remove: "Remove",
        subtotal: "Subtotal",
        shipping: "Shipping",
        free: "Free",
        tax: "Delivery Fees",
        total: "Total",
        proceedToCheckout: "Proceed to Checkout"
      },
      // Checkout
      checkout: {
        title: "Checkout",
        subtitle: "Complete your order information",
        backToCart: "Back to Cart",
        personalInfo: "Personal Information",
        firstName: "First Name",
        lastName: "Last Name",
        email: "Email Address",
        phone: "Phone Number",
        shippingAddress: "Shipping Address",
        streetAddress: "Street Address",
        governorate: "Governorate",
        selectGovernorate: "Select Governorate",
        city: "City",
        selectCity: "Select City",
        selectGovernorateFirst: "Select governorate first",
        zipCode: "ZIP Code",
        additionalInfo: "Additional Information",
        specialInstructions: "Special Instructions",
        specialInstructionsPlaceholder: "Any special delivery instructions...",
        newsletter: "Subscribe to our newsletter for updates and special offers",
        orderSummary: "Order Summary",
        qty: "Qty:",
        subtotal: "Subtotal",
        shipping: "Shipping",
        free: "Free",
        tax: "Delivery Fees",
        total: "Total",
        placeOrder: "Place Order",
        processing: "Processing...",
        secureCheckout: "Secure checkout",
        noPayment: "No payment processing - Order details will be saved",
        contactPayment: "We'll contact you for payment and shipping",
        orderSuccess: "Order Submitted!",
        orderSuccessMessage: "Thank you for your order. We'll contact you soon with shipping details.",
        redirecting: "Redirecting to homepage in 3 seconds...",
        orderError: "Failed to submit order. Please try again."
      },
      // Common
      common: {
        loading: "Loading...",
        error: "Error",
        success: "Success",
        required: "Required",
        optional: "Optional"
      },
      footer: {
        title: "MAZBOOTA is a specialized brand that offers smart devices leveraging AI to enhance the bathing experience through automatic monitoring and control of water temperature, ensuring an enjoyable and safe bathing experience for all family members.",
        rightsReserved: " © 2025 Mazboota. All rights reserved.",
        contactUs: "Contact Us",
      },
    }
  },
  ar: {
    translation: {
      // Navigation
      nav: {
        home: "الرئيسية",
        about: "من نحن",
        products: "المنتجات",
        cart: "السلة"
      },
      // Homepage
      home: {
        hero: {
          title: "تقنية الاستحمام الذكية",
          subtitle: "يحافظ تلقائياً على درجة حرارة الماء المثلى باستخدام تقنية الذكاء الاصطناعي. استحمام آمن وخالي من القلق للأطفال وكبار السن وجميع أفراد العائلة.",
          exploreProducts: "استكشف المنتجات",
          learnMore: "اعرف المزيد"
        },
        stats: {
          familiesJoined: "عائلة انضمت بالفعل",
          comingSoon: "قريباً...",
          getEarlyOff: "احصل على خصم 35%"
        },
        features: {
          title: "تقنية متقدمة لسلامتك",
          subtitle: "يستخدم مقياس الحرارة الذكي من مظبوطة تقنية الذكاء الاصطناعي المتطورة لمراقبة والتحكم في درجة حرارة الماء، مما يضمن سلامة وراحة عائلتك مع كل استحمام.",
          autoRegulation: "تنظيم تلقائي لدرجة الحرارة",
          preventBurns: "يمنع الحروق والصدمات الباردة",
          easyInstallation: "تركيب سهل على الحنفيات الموجودة",
          aiPowered: "تقنية ذكية مدعومة بالذكاء الاصطناعي",
          realTimeMonitoring: "مراقبة وتنبيهات في الوقت الفعلي",
          familyFriendly: "تصميم مناسب للعائلة",
          feature1: {
            title: "مراقبة درجة الحرارة في الوقت الفعلي",
            description: "يراقب باستمرار درجة حرارة الماء لمنع التغيرات المفاجئة وضمان الراحة المثلى."
          },
          feature2: {
            title: "سلامة مدعومة بالذكاء الاصطناعي",
            description: "يستخدم الذكاء الاصطناعي لمنع الحروق والصدمات الباردة، لحماية عائلتك."
          },
          feature3: {
            title: "تكامل ذكي",
            description: "تركيب سهل على الحنفيات الموجودة دون استبدال، يتكامل بسلاسة مع منزلك."
          },
          feature4: {
            title: "حماية العائلة",
            description: "مصمم خصيصاً لسلامة الأطفال وكبار السن، مما يضمن راحة البال لجميع أفراد العائلة."
          }
        },
        benefits: {
          title: "تقنية متقدمة لسلامتك",
          subtitle: "يستخدم مقياس الحرارة الذكي من مظبوطة تقنية الذكاء الاصطناعي المتطورة لمراقبة والتحكم في درجة حرارة الماء، مما يضمن سلامة وراحة عائلتك مع كل استحمام.",
          aiTitle: "تقنية مدعومة",
          aiDescription: "نظامنا الذكي يتعلم تفضيلاتك ويتكيف تلقائياً لتوفير تجربة استحمام مثالية في كل مرة."
        },
        cta: {
          title: "مستعد لتحويل تجربة الاستحمام الخاصة بك؟",
          subtitle: "انضم لأكثر من 150 عائلة اكتشفت بالفعل مستقبل الاستحمام الآمن والذكي.",
          shopNow: "تسوق الآن"
        }
      },
      // About page
      about: {
        hero: {
          title: "عن Mazboota ",
          subtitle: "رائدة في تقنية الاستحمام الذكية لحماية العائلات في جميع أنحاء العالم"
        },
        mission: {
          title: "مهمتنا",
          content: "في مظبوطة، نؤمن أن كل عائلة تستحق تجربة استحمام آمنة ومريحة. مهمتنا هي إحداث ثورة في سلامة الحمام من خلال التقنية المبتكرة المدعومة بالذكاء الاصطناعي التي تمنع الحوادث المرتبطة بدرجة الحرارة وتضمن الراحة المثلى للمستخدمين من جميع الأعمار.",
          subcontent: "نحن نؤمن بأن التكنولوجيا يجب أن تخدم الإنسان من خلال جعل الأنشطة اليومية أكثر أمانًا وراحة ومتعة. يمثل مقياس الحرارة الذكي لدينا هذه الفلسفة من خلال حماية العائلات من الحوادث المرتبطة بدرجة الحرارة مع توفير تجربة استحمام مثالية.",

        },
        story: {
          title: "قصتنا",
          content: "تأسست مظبوطة على يد فريق من المهندسين وخبراء السلامة، وانبثقت من فكرة بسيطة لكنها قوية: استخدام الذكاء الاصطناعي لجعل الأنشطة اليومية أكثر أماناً للعائلات. بعد مشاهدة العديد من حوادث الحروق وصدمات درجة الحرارة في الحمامات، كرس مؤسسونا أنفسهم لإنشاء حل يحمي أكثر أفراد عائلاتنا ضعفاً - الأطفال وكبار السن."
        },
        values: {
          title: "قيمنا",
          subtitle: "توجهنا هذه القيم الأساسية في كل ما نقوم به، من تطوير المنتجات إلى خدمة العملاء.",

          safety: {
            title: "السلامة أولاً",
            description: "كل منتج نصممه يعطي الأولوية لسلامة ورفاهية أفراد عائلتك."
          },
          innovation: {
            title: "الابتكار",
            description: "نستفيد من أحدث تقنيات الذكاء الاصطناعي وإنترنت الأشياء لإنشاء منتجات أذكى وأكثر بديهية."
          },
          accessibility: {
            title: "سهولة الوصول",
            description: "حلولنا مصممة لتكون سهلة التركيب والاستخدام للجميع، بغض النظر عن الخبرة التقنية."
          },
          quality: {
            title: "جودة ممتازة",
            description: "نلتزم بأعلى معايير الجودة في تطوير وتصنيع واختبار منتجاتنا."
          }

        },
        stats: {
          Families: {
            label: "عدد العائلات المحمية",
            number: "150+"
          },
          Safety: {
            label: "معدل السلامة",
            number: "99.9%",
            Monitoring: {
              label: "المراقبة",
              number: "24/7"
            },
            Technology: {
              label: "التقنية المستخدمة",
              number: "الذكاء الاصطناعي"
            }
          },
          technology: {
            title: "تقنيتنا",
            content: "يمثل مقياس الحرارة الذكي من مزبوطة ثمرة سنوات من البحث والتطوير في مجال التحكم بدرجة الحرارة المدعوم بالذكاء الاصطناعي. يمكن لخوارزمياتنا الخاصة التنبؤ بتقلبات درجة الحرارة ومنعها قبل حدوثها، مما يوفر حماية فورية ضد الحروق والصدمات الباردة. يتعلم النظام من أنماط الاستخدام والعوامل البيئية لتحسين الأداء بما يتناسب مع كل منزل على حدة.",
            features: [
              {
                title: "المراقبة اللحظية",
                description: "تتبع مستمر لدرجة الحرارة مع استجابة فورية للتغيّرات"
              },
              {
                title: "الذكاء الاصطناعي التنبؤي",
                description: "خوارزميات تعلم آلي تتنبأ بالمخاطر وتمنعها قبل وقوعها"
              },
              {
                title: "سهولة التركيب",
                description: "تركيب بسيط على الصنابير الموجودة دون تعديلات كبيرة"
              }
            ]
          }
        },

        technology: {
          title: "التقنية وراء مظبوطة",
          content: "يستخدم مقياس الحرارة الذكي لدينا خوارزميات ذكاء اصطناعي متقدمة لمراقبة درجة حرارة المياه باستمرار والتنبؤ بالمخاطر المحتملة قبل حدوثها. يتعلم النظام من أنماط الاستخدام والعوامل البيئية لتوفير حماية مخصصة.",
          features: [
            {
              title: "المراقبة الفورية",
              description: "تتبع مستمر لدرجة الحرارة مع استجابة فورية للتغيرات"
            },
            {
              title: "الذكاء الاصطناعي التنبؤي",
              description: "خوارزميات تعلم آلي تتنبأ بمخاطر درجة الحرارة وتمنعها"
            },
            {
              title: "سهولة التركيب",
              description: "تركيب بسيط على الصنابير الحالية دون تعديلات كبيرة"
            }
          ]
        },
        globalImpact: {
          globalImpactTitle: "الأثر العالمي",
          globalImpactDescription: "تم تصميم تقنيتنا لإحداث تأثير إيجابي على العائلات في جميع أنحاء العالم، من خلال توفير الأمان والراحة في المنازل بمختلف الثقافات والمناخات."
        },
        teamSection: {
          title: "بُني بأيدي خبراء، وصُمم من أجل العائلات",
          description: "يجمع فريقنا بين الخبرة في الذكاء الاصطناعي، وهندسة الأجهزة، وتصميم تجربة المستخدم لصناعة منتجات تُحدث فرقًا حقيقيًا في حياة الناس."
        },

      },


      // Products page
      products: {
        hero: {
          title: "منتجاتنا",
          subtitle: "اكتشف مجموعتنا من أجهزة الاستحمام الذكية المصممة لتعزيز تجربة الاستحمام الخاصة بك بتقنية الذكاء الاصطناعي المتطورة وميزات السلامة التي لا تقبل المساومة."
        },
        smartTechnology: {
          title: "تقنية الاستحمام الذكية",
          subtitle: "كل منتج مصمم بعناية لتوفير أعلى مستوى من السلامة والراحة لعائلتك."
        },
        whyChoose: {
          title: "لماذا تختار منتجات مظبوطة؟",
          subtitle: "منتجاتنا تتميز بميزات متقدمة مصممة خصيصاً لسلامة وراحة العائلة.",
          advancedSafety: {
            title: "سلامة متقدمة",
            description: "حماية مدعومة بالذكاء الاصطناعي ضد الحروق والصدمات الباردة، مصممة خصيصاً لسلامة الأطفال وكبار السن."
          },
          preciseControl: {
            title: "تحكم دقيق",
            description: "مراقبة درجة الحرارة في الوقت الفعلي والتعديل التلقائي لتجربة استحمام مثالية في كل مرة."
          },
          easyInstallation: {
            title: "تركيب سهل",
            description: "إعداد بسيط على الحنفيات الموجودة دون استبدال، متوافق مع معظم أنظمة الاستحمام القياسية."
          }
        },
        cta: {
          title: "مستعد لترقية حمامك؟",
          subtitle: "انضم إلى المجتمع المتنامي من العائلات التي جعلت حماماتها أكثر أماناً وذكاءً مع مظبوطة.",
          learnMore: "اعرف المزيد عن تقنيتنا"
        }
      },
      productCatalog: {
        smartThermometerPro: {
          name: "مظبوطة ثيرمو X – ترمومتر الاستحمام الذكي",
          description: "مظبوطة ثيرمو X هو مقياس رقمي ذكي لدرجة حرارة مياه الاستحمام يعمل تلقائيًا بدون بطاريات أو شحن. يعرض درجة حرارة المياه لحظة بلحظة، ويُصدر تنبيهًا فوريًا عند أي تغير مفاجئ في السخونة أو البرودة، ليمنحك تجربة استحمام أكثر أمانًا وراحة لك ولعائلتك.",
          shortDescription: "ثرموستات ذكي يعمل بالذكاء الاصطناعي لحماية العائلة",
          price: 975,
          originalPrice: 1500,
          features: [
            "تحكم ذكي بدرجة الحرارة بالذكاء الاصطناعي",
            "مراقبة لحظية",
            "حماية للعائلة من الحروق",
            "سهولة التركيب",
            "متكامل مع أنظمة المنزل الذكي",
            "تحكم كامل من تطبيق الجوال"
          ]
        },
        smartThermoB: {
          name: "مظبوطة ثيرمو-B – ترمومتر الاستحمام الذكي",
          description: "مظبوطة ثيرمو-B هو ترمومتر رقمي ذكي مصمم ليمنحك تجربة استحمام أكثر أمانًا وراحة ووعيًا، مع الحفاظ على نفس الدقة والخصائص الذكية الموجودة في Thermo X ولكن بتصميم اقتصادي يعمل ببطارية 9V. يقيس درجة حرارة المياه ومدة الاستحمام لحظيًا بدقة عالية، لحمايتك من التغيرات المفاجئة في الحرارة أو الحروق أو الصدمات الباردة — مع تشغيل مستقر واعتمادية عالية بفضل نظام الطاقة المعتمد على البطارية. مزود بنظام تنبيه ذكي للحرارة، ومؤقت مدمج للدش، وشاشة LED بزاوية رؤية 45°، وتصميم آمن ومتين، مع تركيب بدون أدوات وتشغيل أوتوماتيكي بالكامل.",
          shortDescription: "ترمومتر ذكي يعمل ببطارية 9V مع تحكم دقيق بدرجة الحرارة ومؤقت الاستحمام المدمج",
          price: 450,
          originalPrice: 800,
          features: [
            "تركيب بدون أدوات",
            "يعمل ببطارية 9V",
            "قياس دقيق لدرجة الحرارة ±0.5°C",
            "نظام تنبيه ذكي للحرارة",
            "مؤقّت استحمام مدمج",
            "شاشة LED بزاوية رؤية 45°"
          ]
        }
      }
      ,
      // Product detail
      product: {
        backToProducts: "العودة للمنتجات",
        bestSeller: "الأكثر طلباً",
        inStock: "متاح الآن",
        comingSoon: "قريباً",
        quantity: "الكمية:",
        addToCart: "أضف للسلة",
        addedToCart: "تمت الإضافة للسلة ✓",
        buyNow: "اشتري الآن",
        save: "وفر",
        tabs: {
          overview: "نظرة عامة",
          specifications: "المواصفات",
          installation: "التركيب",
          reviews: "التقييمات"
        },
        overview: {
          keyFeatures: "المميزات الرئيسية",
          benefits: "الفوائد",

          // Feature labels (used in lists / icons)
          selfPowered: "تشغيل ذاتي بدون بطارية",
          realTimeMonitoring: "مراقبة فورية لدرجة الحرارة",
          safetyAlerts: "نظام تنبيه أمان ذكي",
          showerTimer: "مؤقّت استحمام مدمج",
          ledDisplay: "شاشة LED بزاوية رؤية 45°",
          easyInstallation: "تركيب بدون أدوات",
          familyFriendly: "مناسب للعائلة وبدون صيانة",

          // Detailed feature cards
          selfPoweredDetail: {
            title: "تشغيل ذاتي بدون بطارية",
            description:
              "يعمل عبر دينامو مدمج يعتمد على تدفّق المياه لتوليد الكهرباء أثناء الاستخدام. بدون بطاريات أو أسلاك أو أي مصدر طاقة خارجي."
          },

          realTimeMonitoringDetail: {
            title: "مراقبة فورية لدرجة الحرارة",
            description:
              "مستشعر عالي الدقة يقيس حرارة المياه فورًا بدقة ±0.5°م ويستجيب في أقل من 0.5 ثانية."
          },

          safetyAlertsDetail: {
            title: "نظام تنبيه أمان ذكي",
            description:
              "تنبيه صوتي عند حدوث تغيّرات مفاجئة في درجة الحرارة. ويعمل إنذار مستمر إذا انخفضت الحرارة عن 20°م أو تجاوزت 45°م."
          },

          showerTimerDetail: {
            title: "مؤقّت استحمام مدمج",
            description:
              "يبدأ العد تلقائيًا عند تدفّق المياه، لمساعدة المستخدم على متابعة مدة الاستحمام وتقليل هدر المياه."
          },

          ledDisplayDetail: {
            title: "شاشة LED بزاوية رؤية 45°",
            description:
              "شاشة رقمية شفافة وواضحة بزاوية رؤية 45 درجة، سهلة القراءة من أي وضعية—even مع البخار أو الإضاءة الضعيفة."
          },

          easyInstallationDetail: {
            title: "تركيب بدون أدوات",
            description:
              "متوافق مع أي مخرج دش أو حنفية قياس ½ بوصة. تركيب سريع وسهل بدون أدوات أو خبرة سباكة."
          },

          familyFriendlyDetail: {
            title: "مناسب للعائلة وبدون صيانة",
            description:
              "تشغيل تلقائي بالكامل بدون أزرار أو إعدادات. مثالي للأطفال وكبار السن وكل من يهتم بالأمان داخل المنزل."
          },

          // Benefits
          benefitsList: {
            burnProtection: "حماية موثوقة من الحروق والصدمة الحرارية",
            waterAwareness: "وعي أفضل باستهلاك المياه ودرجة حرارتها",
            stressFree: "تجربة استحمام مريحة بدون قلق",
            ecoFriendly: "تصميم صديق للبيئة"
          }
        },

        specifications: {
          title: "المواصفات التقنية",

          powerSource: "مصدر الطاقة",
          powerSourceValue: "مولد مائي داخلي",
          powerSourceBatteryValue: "بطارية 9V (بطاقة عمل طويلة)",

          tempRange: "مدى القياس",
          tempRangeValue: "1° – 99° مئوية",

          accuracy: "دقة القياس",
          accuracyValue: "±0.5°",

          responseTime: "زمن الاستجابة",
          responseTimeValue: "≤ 0.5 ثانية",

          display: "الشاشة",
          displayValue: "شاشة LED رقمية بزاوية 45°",

          alarm: "التنبيه",
          alarmValue: "تنبيه صوتي عند <20° أو >45°",

          timer: "المؤقت",
          timerValue: "عداد وقت الاستحمام تلقائي",

          material: "الخامة",
          materialValue: "بلاستيك ABS عالي الجودة",

          connector: "المقاس",
          connectorValue: "وصلة عالمية ½ بوصة",

          installation: "التركيب",
          installationValue: "بدون أدوات",

          operation: "التشغيل",
          operationValue: "تلقائي بالكامل"
        }
        ,
        installation: {
          title: "دليل التركيب",
          subtitle: "تركيب بسيط في أقل من دقيقتين – بدون أدوات",

          step1: {
            title: "التحضير والتركيب",
            description: "تأكد أن الدش مغلق، ثم فك خرطوم الدش من مخرج المياه."
          },

          step2: {
            title: "تثبيت الجهاز",
            description:
              "ركّب جهاز Mazboota Thermo X على مخرج المياه (½ بوصة) ولفه يدويًا حتى يثبت بإحكام."
          },

          step3: {
            title: "تركيب خرطوم الدش",
            description:
              "ركّب خرطوم الدش في الجهة الأخرى من الجهاز، ثم اربطه جيدًا يدويًا لضمان اتصال آمن ومقاوم للتسريب."
          },

          step4: {
            title: "التشغيل التلقائي",
            description:
              "افتح المياه. سيعمل الجهاز تلقائيًا بالطاقة المولّدة من تدفق المياه — لا بطاريات، لا إعدادات، لا تطبيق."
          },

          step5: {
            title: "استمتع باستحمام آمن",
            description:
              "يعرض الجهاز درجة حرارة المياه ومدة الاستحمام فورًا، ويصدر تنبيهات لحمايتك وحماية عائلتك من السخونة أو البرودة المفاجئة."
          }
        }
        ,
        reviews: {
          title: "تقييمات العملاء",
          comingSoon: "التقييمات قريباً - كن أول من يشارك تجربته!",
          shareExperience: {
            title: "شارك تجربتك",
            description: "نحب أن نسمع عن تجربتك مع منتجاتنا. تواصل معنا لمشاركة ملاحظاتك!"
          },
          joinCommunity: {
            title: "انضم لمجتمعنا",
            description: "تواصل مع مستخدمي مظبوطة الآخرين وابق محدثاً بأحدث الميزات والنصائح."
          }
        },
        videos: {
          title: "فيديوهات المنتج",
          playVideo: "تشغيل الفيديو"
        },
        cta: {
          title: "مستعد لحماية عائلتك؟",
          subtitle: "انضم لآلاف العائلات التي تثق في مظبوطة لاحتياجات سلامة الاستحمام.",
          orderNow: "اطلب الآن"
        }
      },

      // Cart
      cart: {
        title: "سلة التسوق",
        empty: {
          title: "سلتك فارغة",
          subtitle: "يبدو أنك لم تضف أي منتجات لسلتك بعد.",
          continueShopping: "متابعة التسوق"
        },
        item: "عنصر",
        items: "عناصر",
        quantity: "الكمية:",
        remove: "إزالة",
        subtotal: "المجموع الفرعي",
        shipping: "الشحن",
        free: "مجاني",
        tax: "رسوم التوصيل",
        total: "المجموع",
        proceedToCheckout: "متابعة للدفع"
      },
      // Checkout
      checkout: {
        title: "الدفع",
        subtitle: "أكمل معلومات طلبك",
        backToCart: "العودة للسلة",
        personalInfo: "المعلومات الشخصية",
        firstName: "الاسم الأول",
        lastName: "اسم العائلة",
        email: "عنوان البريد الإلكتروني",
        phone: "رقم الهاتف",
        shippingAddress: "عنوان الشحن",
        streetAddress: "عنوان الشارع",
        city: "المدينة",
        state: "الولاية",
        zipCode: "الرمز البريدي",
        country: "البلد",
        orderSummary: "ملخص الطلب",
        qty: "الكمية:",
        subtotal: "المجموع الفرعي",
        shipping: "الشحن",
        free: "مجاني",
        tax: "رسوم التوصيل",
        total: "المجموع",
        placeOrder: "تأكيد الطلب",
        secureCheckout: "دفع آمن",
        noPayment: "لا يوجد معالجة دفع - سيتم حفظ تفاصيل الطلب",
        contactPayment: "سنتواصل معك للدفع والشحن"
      },
      checkout: {
        title: "إتمام الطلب",
        subtitle: "أكمل معلومات طلبك",
        backToCart: "العودة إلى السلة",
        personalInfo: "المعلومات الشخصية",
        firstName: "الاسم الأول",
        lastName: "اسم العائلة",
        email: "عنوان البريد الإلكتروني",
        phone: "رقم الهاتف",
        shippingAddress: "عنوان الشحن",
        streetAddress: "عنوان الشارع",
        governorate: "المحافظة",
        selectGovernorate: "اختر المحافظة",
        city: "المدينة",
        selectCity: "اختر المدينة",
        selectGovernorateFirst: "اختر المحافظة أولاً",
        zipCode: "الرمز البريدي",
        additionalInfo: "معلومات إضافية",
        specialInstructions: "تعليمات خاصة",
        specialInstructionsPlaceholder: "أي تعليمات خاصة للتوصيل...",
        newsletter: "اشترك في نشرتنا الإخبارية للحصول على التحديثات والعروض الخاصة",
        orderSummary: "ملخص الطلب",
        qty: "الكمية:",
        subtotal: "المجموع الفرعي",
        shipping: "الشحن",
        free: "مجاني",
        tax: "الضريبة",
        total: "المجموع الكلي",
        placeOrder: "تأكيد الطلب",
        processing: "جاري المعالجة...",
        secureCheckout: "إتمام الشراء",
        noPayment: "لا توجد معالجة دفع - سيتم حفظ تفاصيل الطلب",
        contactPayment: "سنتواصل معك للدفع والشحن",
        orderSuccess: "تم إرسال الطلب!",
        orderSuccessMessage: "شكراً لك على طلبك. سنتواصل معك قريباً بتفاصيل الشحن.",
        redirecting: "إعادة توجيه إلى الصفحة الرئيسية خلال 3 ثوانٍ...",
        orderError: "فشل في إرسال الطلب. يرجى المحاولة مرة أخرى."
      },
      // Common

      common: {
        loading: "جاري التحميل...",
        error: "خطأ",
        success: "نجح",
        required: "مطلوب",
        optional: "اختياري"
      }
      ,
      footer: {
        title: "مظبوطة هي علامة تجارية متخصصة تقدم أجهزة ذكية تعتمد على الذكاء الاصطناعي لتحسين تجربة الاستحمام من خلال المراقبة والتحكم التلقائي في درجة حرارة المياه، مما يضمن تجربة استحمام ممتعة وآمنة لجميع أفراد الأسرة.",
        rightsReserved: "© 2025 مظبوطة. جميع الحقوق محفوظة.",
        contactUs: "اتصل بنا",

      }

    }
  }
};
// Egyptian Governorates with their cities (for reference)
export const egyptianLocationsData = {
  'Cairo': {
    nameAr: 'القاهرة',
    cities: ['Cairo', 'New Cairo', 'Heliopolis', 'Maadi', 'Nasr City', 'Zamalek', 'Downtown Cairo', 'Shubra', 'Helwan', 'Mokattam']
  },
  'Alexandria': {
    nameAr: 'الإسكندرية',
    cities: ['Alexandria', 'Borg El Arab', 'Agami', 'Montaza', 'Sidi Gaber', 'Smouha', 'Stanley', 'Gleem', 'Shatby', 'Raml Station']
  },
  'Giza': {
    nameAr: 'الجيزة',
    cities: ['Giza', '6th of October City', 'Sheikh Zayed', 'Dokki', 'Mohandessin', 'Agouza', 'Haram', 'Faisal', 'Imbaba', 'Bulaq al-Dakrur']
  },
  'Qalyubia': {
    nameAr: 'القليوبية',
    cities: ['Banha', 'Shubra El Kheima', 'Qalyub', 'Khanka', 'Kafr Shukr', 'Tukh', 'Qaha', 'Shibin al-Qanater', 'Obour City', 'Khosous']
  },
  'Port Said': {
    nameAr: 'بورسعيد',
    cities: ['Port Said', 'Port Fouad', 'Al Arab', 'Al Manakh', 'Al Sharq', 'Al Zohour', 'Al Ganoub', 'Al Dawahy', 'Al Sabah', 'Al Gomhoreya']
  },
  'Suez': {
    nameAr: 'السويس',
    cities: ['Suez', 'Ain Sokhna', 'Ataqah', 'Faisal', 'Al Ganayen', 'Al Salam', 'Al Arbaeen', 'Suez Al Gadida', 'Al Malaha', 'Al Zeitoun']
  },
  'Luxor': {
    nameAr: 'الأقصر',
    cities: ['Luxor', 'Esna', 'Armant', 'Al Qurna', 'Al Bayadiyah', 'Al Tod', 'Al Zeiniya', 'Karnak', 'West Bank', 'East Bank']
  },
  'Dakahlia': {
    nameAr: 'الدقهلية',
    cities: ['Mansoura', 'Talkha', 'Dekernes', 'Aga', 'Minyat an Nasr', 'Sinbillawain', 'Al Kurdi', 'Bani Ubaid', 'Al Manzala', 'Matariya']
  },
  'Gharbia': {
    nameAr: 'الغربية',
    cities: ['Tanta', 'El Mahalla El Kubra', 'Kafr El Zayat', 'Zifta', 'Samannud', 'Qutour', 'Bassioun', 'Al Santa', 'Kafr El Sheikh Salam', 'Shubrakhit']
  },
  'Asyut': {
    nameAr: 'أسيوط',
    cities: ['Asyut', 'Dayrut', 'Qusiya', 'Manfalut', 'Abnoub', 'Al Fath', 'Sahel Selim', 'Al Badari', 'Sidfa', 'Al Ghanayem']
  },
  'Ismailia': {
    nameAr: 'الإسماعيلية',
    cities: ['Ismailia', 'Fayed', 'Qantara Sharq', 'Qantara Gharb', 'Abu Suwir', 'Kasaseen', 'Nefesha', 'Serapeum', 'Tal al-Kabir', 'Al Mahsama']
  },
  'Fayyum': {
    nameAr: 'الفيوم',
    cities: ['Fayyum', 'Tamiya', 'Snuris', 'Itsa', 'Yusuf al-Siddiq', 'Ibshaway', 'Al Azab', 'Qasr Rashwan', 'Manshaat Abdullah', 'Fidimin']
  },
  'Sharqia': {
    nameAr: 'الشرقية',
    cities: ['Zagazig', 'Bilbays', '10th of Ramadan City', 'Minya al-Qamh', 'Abu Hammad', 'Al Qurayn', 'Kafr Saqr', 'Awlad Saqr', 'Diyarb Najm', 'Mashtul as-Suq']
  },
  'Aswan': {
    nameAr: 'أسوان',
    cities: ['Aswan', 'Kom Ombo', 'Edfu', 'Daraw', 'Nasr al-Nuba', 'Abu Simbel', 'Kalabsha', 'Elephantine', 'Philae', 'Al Shellal']
  },
  'Damietta': {
    nameAr: 'دمياط',
    cities: ['Damietta', 'New Damietta', 'Kafr Saad', 'Faraskur', 'Al Zarqa', 'Al Rawda', 'Kafr al-Batikh', 'Azbet al-Burg', 'Mit Abou Ghalib', 'Kafr al-Sheikh']
  },
  'Beheira': {
    nameAr: 'البحيرة',
    cities: ['Damanhur', 'Kafr El Dawwar', 'Rashid', 'Edko', 'Abu al-Matamir', 'Delengat', 'Mahmudiyah', 'Rahmaniyah', 'Badr', 'Wadi al-Natrun']
  },
  'Minya': {
    nameAr: 'المنيا',
    cities: ['Minya', 'Mallawi', 'Bani Mazar', 'Matay', 'Samalut', 'Abu Qurqas', 'Derr Mawas', 'Maghagha', 'Al Adwa', 'Al Idwa']
  },
  'Beni Suef': {
    nameAr: 'بني سويف',
    cities: ['Beni Suef', 'Al Wasta', 'Naser', 'Ihnasya', 'Fashn', 'Sumusta al-Waqf', 'Al Lahun', 'Maydum', 'Herakleopolis', 'Deshasha']
  },
  'Qena': {
    nameAr: 'قنا',
    cities: ['Qena', 'Nag Hammadi', 'Qus', 'Dishna', 'Abu Tesht', 'Farshut', 'Naqada', 'Al Waqf', 'Dendera', 'Al Balyana']
  },
  'Sohag': {
    nameAr: 'سوهاج',
    cities: ['Sohag', 'Akhmim', 'Girga', 'Al Balyana', 'Al Maraghah', 'Al Monshah', 'Dar al-Salam', 'Juhaynah', 'Sakultah', 'Tahta']
  },
  'Red Sea': {
    nameAr: 'البحر الأحمر',
    cities: ['Hurghada', 'Safaga', 'Quseer', 'Marsa Alam', 'Shalatin', 'Halaib', 'Ras Ghareb', 'El Gouna', 'Soma Bay', 'Makadi Bay']
  },
  'Monufia': {
    nameAr: 'المنوفية',
    cities: ['Shibin El Kom', 'Menouf', 'Ashmoun', 'Al Bagour', 'Quwaysna', 'Berket El Sabaa', 'Tala', 'Al Shohada', 'Sadat City', 'Zawyet Razin']
  },
  'Kafr El Sheikh': {
    nameAr: 'كفر الشيخ',
    cities: ['Kafr El Sheikh', 'Desouk', 'Fuwwah', 'Metoubes', 'Qallin', 'Sidi Salim', 'Hamoul', 'Baltim', 'Al Riad', 'Burullus']
  },
  'North Sinai': {
    nameAr: 'شمال سيناء',
    cities: ['Arish', 'Sheikh Zuweid', 'Rafah', 'Bir al-Abd', 'Al Hasana', 'Rummanah', 'Nakhl', 'Al Qantarah', 'Baloza', 'Al Kharruba']
  },
  'South Sinai': {
    nameAr: 'جنوب سيناء',
    cities: ['Sharm El Sheikh', 'Dahab', 'Nuweiba', 'Taba', 'Saint Catherine', 'Ras Sidr', 'Abu Rudeis', 'Abu Zenima', 'Tor', 'Al Milga']
  },
  'Matrouh': {
    nameAr: 'مطروح',
    cities: ['Marsa Matruh', 'Al Alamein', 'Dabaa', 'Al Hamam', 'Sidi Barrani', 'Salloum', 'Siwa', 'Barani', 'Al Negila', 'Zawyet Umm el Rakham']
  },
  'New Valley': {
    nameAr: 'الوادي الجديد',
    cities: ['Kharga', 'Dakhla', 'Farafra', 'Baris', 'Balat', 'Mut', 'Al Qasr', 'Bashendi', 'Tenida', 'Paris']
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage']
    }
  });

export default i18n;

