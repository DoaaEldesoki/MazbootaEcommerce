import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation resources
const resources = {
  en: {
    translation: {

      // Navigation
      nav: {
        menu: "Menu",
        home: "Home",
        about: "About",
        products: "Products",
        cart: "Cart"
      },
      // Homepage
      home: {
        hero: {
          title: "Smart devices for a safer home",
          subtitle: "Protect your home from gas leaks, from hot water burns, from electric shock, and more..",
          order: "Details and order",
          details: "Learn more",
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
          subtitle: "Mazboota's smart thermometer shows the water temperature in real time and warns you when it changes suddenly, for a safer shower.",
          autoRegulation: "Live temperature display",
          preventBurns: "Warns you about burns and cold shocks",
          easyInstallation: "Easy installation on existing faucets",
          aiPowered: "Built-in shower timer",
          realTimeMonitoring: "Real-time monitoring and alerts",
          familyFriendly: "Family-friendly design",
          feature1: {
            title: "Real-time Temperature Monitoring",
            description: "Continuously measures water temperature and shows you any change as it happens."
          },
          feature2: {
            title: "Safety Alerts",
            description: "Sounds an alert when the water gets too hot or too cold, so your family can react in time."
          },
          feature3: {
            title: "Easy Installation",
            description: "Installs on your existing faucet, without replacing it."
          },
          feature4: {
            title: "Family Protection",
            description: "Specially designed for children and elderly safety, ensuring peace of mind for all family members."
          }
        },
        benefits: {
          title: "Advanced Technology for Your Safety",
          subtitle: "Mazboota's smart thermometer shows the water temperature in real time and warns you when it changes suddenly, for a safer shower.",
          aiTitle: "Know before you step in",
          aiDescription: "The screen shows the water temperature and an alert warns you if it changes, so you can adjust the tap yourself."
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
          content: "At Mazboota, we believe that every family deserves a safe and comfortable shower experience. Our mission is to make bathrooms safer with smart devices that show the water temperature and warn users of all ages when it becomes risky.",
          subcontent: "We believe that technology should serve humanity by making everyday activities safer, more comfortable, and more enjoyable. Our smart thermometer represents this philosophy by warning families about risky water temperatures.",
        },
        story: {
          title: "Our Story",
          content: "Founded by a team of engineers and safety experts, Mazboota emerged from a simple yet powerful idea: using smart technology to make everyday activities safer for families. After witnessing numerous incidents of scalding and temperature shock in bathrooms, our founders dedicated themselves to creating a solution that helps protect the most vulnerable members of our families - children and the elderly."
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
            description: "We use smart technology to create simpler, more intuitive products."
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
              label: "Temperature Display",
              number: "°C"
            },

          },




        },
        technology: {
          title: "The Technology Behind Mazboota",
          content: "Our smart thermometer continuously measures water temperature, shows it on an LED screen, and sounds an alert when it changes suddenly or leaves the safe range.",
          features: [
            {
              title: "Real-time Monitoring",
              description: "Continuous temperature tracking with instant response to changes"
            },
            {
              title: "Safety Alerts",
              description: "An audible alert when the water becomes too hot or too cold"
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
          description: "Our team combines expertise in hardware engineering and user experience design to create products that truly make a difference in people's lives."
        },
      },
      // Products page
      products: {
        hero: {
          title: "Our Products",
          subtitle: "Smart devices for a safer home: shower water temperature and gas heater safety."
        },
        smartTechnology: {
          title: "Our Smart Devices",
          subtitle: "Each product is carefully engineered to provide the highest level of safety and comfort for your family."
        },
        whyChoose: {
          title: "Why Choose Mazboota Products?",
          subtitle: "Our products stand out with advanced features designed specifically for family safety and comfort.",
          advancedSafety: {
            title: "Advanced Safety",
            description: "Alerts that warn you about burns and cold shocks, designed with children and the elderly in mind."
          },
          preciseControl: {
            title: "Precise Reading",
            description: "Real-time temperature monitoring, so you know how hot the water is before you step in."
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
        heaterInsulator: {
          "type": "Shock protection for electric water heaters",
          "name": "Mazboota Shock Guard",
          "description": "A small fitting installed under your electric water heater. It creates an insulating break that helps reduce leaked electricity reaching the water and pipes. It resists heat and pressure and does not reduce water pressure. Sold as a single piece: a heater needs two, one for cold and one for hot.",
          "shortDescription": "A small fitting under the heater that helps guard against electricity leaking into the water.",
          "tagline": "An extra layer of safety for your electric heater",
          "cardLine": "Helps guard against electricity leaking into the water",
          "points": [
            "Helps protect against electricity leaking from the heater",
            "Installs in about 5 minutes, no breaking walls",
            "Half-inch, for storage and instant heaters"
          ],
          "safetyNote": "Important: the insulator is an extra safety aid. It does not replace proper earthing, an earth-leakage breaker, or servicing your heater. If you feel electricity in the water or a tap: do not touch it, switch off the power at the fuse box, and call a technician.",
          "benefits": [
            "Isolates leaked electricity and lowers the voltage reaching the water",
            "Does not reduce water pressure or temperature",
            "Quick to fit, no special tools",
            "Materials resist heat, pressure and rust",
            "Suits storage heaters, instant heaters and electric taps"
          ],
          "features": [
            {
              "title": "Where it goes",
              "description": "On the cold water inlet or the hot water outlet, under the heater."
            },
            {
              "title": "PBT body",
              "description": "Resists heat, pressure and wear."
            },
            {
              "title": "Brass fitting, silicone gaskets",
              "description": "A brass connector with silicone gaskets that prevent leaks."
            }
          ],
          "specs": [
            [
              "Contents",
              "One piece"
            ],
            [
              "Body",
              "PBT"
            ],
            [
              "Connector",
              "Brass"
            ],
            [
              "Gaskets",
              "Silicone"
            ],
            [
              "Size",
              "Half inch"
            ],
            [
              "Use",
              "Storage and instant heaters, electric taps"
            ]
          ],
          "installSubtitle": "About 5 minutes. Switch off the heater power and close both water valves before you start.",
          "steps": [
            {
              "title": "Remove the hose",
              "description": "Unscrew the water hose under the heater."
            },
            {
              "title": "Fit the insulator",
              "description": "Screw it onto the heater connection with thread tape."
            },
            {
              "title": "Reconnect and check",
              "description": "Screw the hose onto the insulator, open the water and check there is no leak."
            }
          ],
          "ctaTitle": "Protect your heater connection",
          "ctaSubtitle": "Add a layer of safety to the electric heater in your home."
        },
        gasGuard: {
          type: "Smart safety adapter for gas heaters",
          "name": "Mazboota Gas Guard One – Smart Gas Heater Safety Adapter",
          "description": "Gas Guard One powers your gas heater from a wall adapter instead of batteries, and keeps watching the air for flammable gas and carbon monoxide (CO). If the air turns unsafe it cuts power to the heater, lights a red lamp and sounds a buzzer.",
          "shortDescription": "Cuts the heater and sounds an alarm when it detects gas or CO.",
          "tagline": "An extra layer of safety for your gas heater",
          "cardLine": "Gas and CO alarm for your heater",
          "points": [
            "Cuts the heater and sounds an alarm on gas or CO",
            "Replaces the heater batteries",
            "Installs in about 10 minutes, no tools"
          ],
          "safetyNote": "Important: Gas Guard One is an extra safety aid. It does not replace good ventilation or regular servicing of your heater. If you smell gas or hear the alarm: no flames or switches, close the main gas valve, open windows, leave, and call 129 from outside.",
          "benefits": [
            "Watches for flammable gas and CO all the time",
            "Cuts power to the heater when the air turns unsafe",
            "Red light and buzzer: slow beeps for gas, fast beeps for CO",
            "Replaces the heater batteries"
          ],
          "features": [
            {
              "title": "Powers the heater",
              "description": "Gives a steady 3 V from the wall adapter, in place of batteries."
            },
            {
              "title": "Clear lights",
              "description": "Green: the heater has power. Yellow: device status. Red: danger."
            },
            {
              "title": "Three modes",
              "description": "PROTECT for normal use, OFF, and ALWAYS ON which powers the heater with no gas protection."
            },
            {
              "title": "Warm-up",
              "description": "About 3 minutes every time it gets power. The heater stays off meanwhile."
            }
          ],
          "specs": [
            [
              "Model",
              "GGO-1"
            ],
            [
              "Detects",
              "LPG, natural gas, carbon monoxide"
            ],
            [
              "Input",
              "5 V DC, 2 A (supplied adapter)"
            ],
            [
              "Output to heater",
              "3 V DC, up to 2 A"
            ],
            [
              "Works with",
              "Heaters with a DC socket, or C / D batteries"
            ],
            [
              "Use",
              "Indoor only"
            ],
            [
              "In the box",
              "Unit with cable, adapter, battery placeholders, Y cable, manual"
            ],
            [
              "Made in",
              "Egypt"
            ]
          ],
          "installSubtitle": "About ten minutes, no tools. Set the switch to OFF and unplug the adapter before connecting anything.",
          "steps": [
            {
              "title": "Choose the place",
              "description": "Hang it under the heater, grille facing the room, away from water and steam, near a dry wall socket."
            },
            {
              "title": "Connect the heater",
              "description": "DC socket heaters: plug it straight in. Battery heaters: take out the batteries and use the placeholders, red (+), black (−)."
            },
            {
              "title": "Power up and test",
              "description": "Plug in the adapter, choose PROTECT, wait about 3 minutes until the green light is on, then open the hot tap."
            }
          ],
          "ctaTitle": "Add a layer of safety to your heater",
          "ctaSubtitle": "Gas Guard One watches for gas and CO and cuts power to the heater when the air turns unsafe."
        },
        smartThermometerPro: {
          type: "Smart thermometer for shower water",
          name: "Mazboota Thermo X – Smart Digital Bath Thermometer",
          description: "Mazboota Thermo X is a next-generation, self-powered digital bath thermometer designed to protect your family from sudden temperature changes, burns, and cold shocks. It monitors real-time water temperature and shower duration automatically — with no batteries, no charging, and no maintenance.",
          shortDescription: "battery-free smart shower thermometer with instant temperature display and safety alerts.",
          price: 975,
          originalPrice: 1500,
          features: [
            "Live Temperature Display",
            "Real-time Monitoring",
            "Family Safety Protection",
            "Easy Installation",
            "Built-In Shower Timer",
            "Audible Safety Alerts"
          ]
        },
        smartThermoB: {
          type: "Battery-powered smart thermometer for shower water",
          name: "Mazboota Thermo-B – Smart Digital Bath Thermometer",
          description: "Mazboota Thermo-B is an intelligent digital bath thermometer powered by a reliable 9V battery, delivering the same safety and comfort features as Thermo X in an economical design. It instantly measures water temperature and shower duration with precision, protecting you from sudden temperature changes, burns, and cold shocks. Features automatic activation, instant high-precision temperature monitoring, smart heat alerts, built-in shower timer, and a 45° angle LED display—all without any tools or setup required.",
          shortDescription: "Battery-powered smart shower thermometer with precise temperature reading and built-in timer.",
          price: 450,
          originalPrice: 800,
          features: [
            "Tool-Free Installation",
            "9V Battery Powered",
            "Precise Temperature Reading",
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
        outOfStock: "Out of stock",
        comingSoon: "Coming soon",
        quantity: "Quantity:",
        addToCart: "Add to Cart",
        addedToCart: "Added to Cart ✓",
        buyNow: "Buy Now",
        notifyMe: "Notify me",
        priceSoon: "Price coming soon",
        tagline: "Know the water temperature before it burns you",
        deliveryFee: "+ {{fee}} {{currency}} delivery",
        noBattery: "No batteries, no charging",
        battery: "Runs on a 9V battery",
        batteryDescription: "Reliable 9V battery power for stable operation with low consumption and long runtime.",
        noTools: "Install it yourself, no tools needed",
        warranty: "1-year warranty",
        warrantyText: "Comprehensive warranty coverage for peace of mind.",
        photo: "Photo",
        shortNames: {
          smartThermometerPro: "Mazboota Thermo X",
          smartThermoB: "Mazboota Thermo-B",
          gasGuard: "Mazboota Gas Guard One",
          heaterInsulator: "Mazboota Shock Guard"
        },
        notFound: "Product not found",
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
            burnProtection: "Clear Burn & Cold Shock Warnings",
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
        orderFailed: "Your order was not sent. Check your internet connection and try again.",
        contactUs: "Or contact us on Facebook",
        orderSuccessMessage: "Thank you for your order. We'll contact you soon with shipping details.",
        redirecting: "Redirecting to homepage in 3 seconds...",
        orderError: "Failed to submit order. Please try again."
      },
      // Common
      order: {
        "yourDetails": "Your details",
        "mobile": "Mobile number",
        "phoneError": "Enter an Egyptian mobile number, 11 digits starting with 01.",
        "address": "Delivery address",
        "area": "City / area",
        "street": "Street, building and flat",
        "notes": "Delivery notes",
        "payment": "Payment method",
        "cod": "Cash on delivery",
        "codHint": "Pay in cash when your order arrives.",
        "received": "Your order is in!",
        "number": "Order number",
        "payOnDelivery": "Pay {{total}} in cash on delivery",
        "willCall": "We will contact you on {{phone}} to confirm it.",
        "sentEmail": "A receipt was sent to {{email}}.",
        "sentWhatsapp": "A confirmation was sent on WhatsApp to {{phone}}.",
        "sentBoth": "A receipt was sent to {{email}} and a confirmation on WhatsApp to {{phone}}.",
        "saveReceipt": "Save / print receipt",
        "backHome": "Back to home"
      },
      common: {
        loading: "Loading...",
        error: "Error",
        success: "Success",
        required: "Required",
        optional: "Optional"
      },
      footer: {
        title: "MAZBOOTA is a specialized brand of smart shower devices that show the water temperature and warn you when it changes, for a safer bathing experience for all family members.",
        rightsReserved: " © 2025 Mazboota. All rights reserved.",
        contactUs: "Contact Us",
      },
    }
  },
  ar: {
    translation: {
      // Navigation
      nav: {
        menu: "القائمة",
        home: "الرئيسية",
        about: "من نحن",
        products: "المنتجات",
        cart: "السلة"
      },
      // Homepage
      home: {
        hero: {
          title: "أجهزة ذكية لبيت أأمن",
          subtitle: "احمي بيتك من تسريب الغاز، ومن حروق المية السخنة، ومن الصعق الكهربائي، وأكتر..",
          order: "التفاصيل والطلب",
          details: "اعرف أكتر",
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
          subtitle: "يعرض مقياس الحرارة الذكي من مظبوطة درجة حرارة الماء لحظة بلحظة وينبّهك عند أي تغير مفاجئ، لاستحمام أكثر أمانًا.",
          autoRegulation: "عرض فوري لدرجة الحرارة",
          preventBurns: "ينبّهك من الحروق والصدمات الباردة",
          easyInstallation: "تركيب سهل على الحنفيات الموجودة",
          aiPowered: "مؤقّت استحمام مدمج",
          realTimeMonitoring: "مراقبة وتنبيهات في الوقت الفعلي",
          familyFriendly: "تصميم مناسب للعائلة",
          feature1: {
            title: "مراقبة درجة الحرارة في الوقت الفعلي",
            description: "يقيس درجة حرارة الماء باستمرار ويوضّح لك أي تغير لحظة حدوثه."
          },
          feature2: {
            title: "تنبيهات السلامة",
            description: "يُصدر تنبيهًا عندما تصبح المياه ساخنة أو باردة أكثر من اللازم، لتتصرف أسرتك في الوقت المناسب."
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
          subtitle: "يعرض مقياس الحرارة الذكي من مظبوطة درجة حرارة الماء لحظة بلحظة وينبّهك عند أي تغير مفاجئ، لاستحمام أكثر أمانًا.",
          aiTitle: "تقنية مدعومة",
          aiDescription: "تعرض الشاشة درجة حرارة المياه وينبّهك الجهاز إذا تغيرت، لتضبط الصنبور بنفسك."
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
          content: "في مظبوطة، نؤمن أن كل عائلة تستحق تجربة استحمام آمنة ومريحة. مهمتنا هي جعل الحمام أكثر أمانًا بأجهزة ذكية تعرض درجة حرارة المياه وتنبّه المستخدمين من جميع الأعمار عندما تصبح خطرة.",
          subcontent: "نحن نؤمن بأن التكنولوجيا يجب أن تخدم الإنسان من خلال جعل الأنشطة اليومية أكثر أمانًا وراحة ومتعة. يمثل مقياس الحرارة الذكي لدينا هذه الفلسفة من خلال تنبيه العائلات إلى درجات حرارة المياه الخطرة.",

        },
        story: {
          title: "قصتنا",
          content: "تأسست مظبوطة على يد فريق من المهندسين وخبراء السلامة، وانبثقت من فكرة بسيطة لكنها قوية: استخدام التقنية الذكية لجعل الأنشطة اليومية أكثر أماناً للعائلات. بعد مشاهدة العديد من حوادث الحروق وصدمات درجة الحرارة في الحمامات، كرس مؤسسونا أنفسهم لإنشاء حل يساعد على حماية أكثر أفراد عائلاتنا ضعفاً - الأطفال وكبار السن."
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
            description: "نستخدم التقنية الذكية لإنشاء منتجات أبسط وأكثر بديهية."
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
              label: "عرض الحرارة",
              number: "°C"
            }
          },
          technology: {
            title: "تقنيتنا",
            content: "مقياس الحرارة الذكي من مظبوطة يقيس درجة حرارة المياه باستمرار ويعرضها على شاشة LED، ويُصدر تنبيهًا عند تغيرها المفاجئ أو خروجها عن النطاق الآمن.",
            features: [
              {
                title: "المراقبة اللحظية",
                description: "تتبع مستمر لدرجة الحرارة مع استجابة فورية للتغيّرات"
              },
              {
                title: "تنبيهات السلامة",
                description: "تنبيه صوتي عندما تصبح المياه ساخنة أو باردة أكثر من اللازم"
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
          content: "يقيس مقياس الحرارة الذكي لدينا درجة حرارة المياه باستمرار ويعرضها على شاشة LED، ويُصدر تنبيهًا عند تغيرها المفاجئ أو خروجها عن النطاق الآمن.",
          features: [
            {
              title: "المراقبة الفورية",
              description: "تتبع مستمر لدرجة الحرارة مع استجابة فورية للتغيرات"
            },
            {
              title: "تنبيهات السلامة",
              description: "تنبيه صوتي عندما تصبح المياه ساخنة أو باردة أكثر من اللازم"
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
          description: "يجمع فريقنا بين الخبرة في هندسة الأجهزة وتصميم تجربة المستخدم لصناعة منتجات تُحدث فرقًا حقيقيًا في حياة الناس."
        },

      },


      // Products page
      products: {
        hero: {
          title: "منتجاتنا",
          subtitle: "أجهزة ذكية لبيت أأمن: حرارة مياه الدش وأمان سخان الغاز."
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
            description: "تنبيهات تحذّرك من الحروق والصدمات الباردة، مصممة لسلامة الأطفال وكبار السن."
          },
          preciseControl: {
            title: "قراءة دقيقة",
            description: "مراقبة درجة الحرارة في الوقت الفعلي، لتعرف سخونة المياه قبل أن تقف تحتها."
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
        heaterInsulator: {
          "type": "درع حماية لسخان الكهرباء",
          "name": "Mazboota Shock Guard",
          "description": "وصلة صغيرة بتتركب تحت سخان الكهرباء، وبتعمل فاصل عازل يساعد على تقليل انتقال الكهرباء المتسربة للمية والمواسير. خاماتها مقاومة للحرارة والضغط، ومش بتقلل ضغط المية. السعر للقطعة الواحدة، والسخان محتاج قطعتين: واحدة للبارد وواحدة للسخن.",
          "shortDescription": "وصلة صغيرة تحت السخان تساعد على حمايتك من تسريب الكهرباء في المية.",
          "tagline": "طبقة أمان إضافية لسخان الكهرباء",
          "cardLine": "يساعد على حمايتك من تسريب الكهرباء في المية",
          "points": [
            "يساعد على الحماية من تسريب كهرباء السخان",
            "تركيب في حوالي 5 دقائق من غير تكسير",
            "مقاس نص بوصة، لسخانات التخزين والفوري"
          ],
          "safetyNote": "مهم: العازل وسيلة أمان إضافية، ولا يغني عن التأريض السليم وقاطع التسريب الأرضي وصيانة السخان. لو حسيت بكهرباء في المية أو الحنفية: لا تلمسها، افصل الكهرباء من اللوحة، واتصل بفني.",
          "benefits": [
            "بيعزل الكهرباء المتسربة ويقلل الجهد الواصل للمية",
            "لا يقلل ضغط المية ولا حرارتها",
            "تركيب سريع من غير تكسير أو أدوات خاصة",
            "خامات مقاومة للحرارة والضغط والصدأ",
            "مناسب لسخانات التخزين والفوري والحنفيات الكهربائية"
          ],
          "features": [
            {
              "title": "مكان التركيب",
              "description": "على مدخل المية الباردة أو مخرج السخنة، تحت السخان."
            },
            {
              "title": "خامة PBT",
              "description": "مقاومة للحرارة والضغط والتآكل."
            },
            {
              "title": "وصلة نحاس وجوانات سيليكون",
              "description": "وصلة من النحاس الصافي وجوانات سيليكون تمنع التسريب."
            }
          ],
          "specs": [
            [
              "المحتويات",
              "قطعة واحدة"
            ],
            [
              "الخامة",
              "PBT"
            ],
            [
              "الوصلة",
              "نحاس"
            ],
            [
              "الجوانات",
              "سيليكون"
            ],
            [
              "المقاس",
              "نص بوصة"
            ],
            [
              "الاستخدام",
              "سخانات تخزين وفوري وحنفيات كهربائية"
            ]
          ],
          "installSubtitle": "حوالي 5 دقائق. افصل الكهرباء عن السخان واقفل محابس المية البارد والسخن قبل ما تبدأ.",
          "steps": [
            {
              "title": "فك الخرطوم",
              "description": "فك خرطوم المية من تحت السخان."
            },
            {
              "title": "ركّب العازل",
              "description": "اربطه على وصلة السخان مع لف تيفلون."
            },
            {
              "title": "وصّل واتأكد",
              "description": "اربط الخرطوم في العازل، افتح المية واتأكد إن مفيش تسريب."
            }
          ],
          "ctaTitle": "أمّن وصلة السخان",
          "ctaSubtitle": "ضيف طبقة أمان لسخان الكهرباء في بيتك."
        },
        gasGuard: {
          type: "محول أمان ذكي لسخان الغاز",
          "name": "Mazboota Gas Guard One – محول أمان ذكي لسخان الغاز",
          "description": "يشغّل Gas Guard One سخان الغاز من محول كهرباء بدلًا من البطاريات، ويراقب الهواء باستمرار بحثًا عن الغاز القابل للاشتعال وأول أكسيد الكربون. إذا أصبح الهواء غير آمن يقطع الكهرباء عن السخان ويضيء اللمبة الحمراء ويطلق الإنذار.",
          "shortDescription": "يفصل السخان ويطلق إنذارًا عند اكتشاف غاز أو أول أكسيد الكربون.",
          "tagline": "طبقة أمان إضافية لسخان الغاز",
          "cardLine": "إنذار غاز وأول أكسيد الكربون لسخانك",
          "points": [
            "يفصل السخان ويطلق إنذارًا عند تسرب الغاز أو أول أكسيد الكربون",
            "بديل بطاريات السخان",
            "تركيب في حوالي 10 دقائق من غير أدوات"
          ],
          "safetyNote": "مهم: Gas Guard One وسيلة أمان إضافية، ولا يغني عن التهوية الجيدة والصيانة الدورية للسخان. إذا شممت غازًا أو سمعت الإنذار: لا تشعل نارًا ولا تلمس أي مفتاح، أغلق محبس الغاز الرئيسي، افتح الشبابيك، اخرج، واتصل بـ 129 من الخارج.",
          "benefits": [
            "يراقب الغاز القابل للاشتعال وأول أكسيد الكربون طوال الوقت",
            "يقطع الكهرباء عن السخان عندما يصبح الهواء غير آمن",
            "لمبة حمراء وإنذار: صفير بطيء للغاز وسريع لأول أكسيد الكربون",
            "يغني عن بطاريات السخان"
          ],
          "features": [
            {
              "title": "يشغّل السخان",
              "description": "يمنح 3 فولت ثابتة من محول الكهرباء بدلًا من البطاريات."
            },
            {
              "title": "لمبات واضحة",
              "description": "الأخضر: السخان يصله الكهرباء. الأصفر: حالة الجهاز. الأحمر: خطر."
            },
            {
              "title": "ثلاثة أوضاع",
              "description": "PROTECT للاستخدام العادي، و OFF، و ALWAYS ON الذي يشغّل السخان بدون أي حماية من الغاز."
            },
            {
              "title": "استعداد الجهاز للعمل",
              "description": "الجهاز بيحتاج حوالي 3 دقائق يجهز فيها كل مرة توصله الكهرباء، ويظل السخان مفصولًا خلالها."
            }
          ],
          "specs": [
            [
              "الموديل",
              "GGO-1"
            ],
            [
              "يكتشف",
              "البوتاجاز والغاز الطبيعي وأول أكسيد الكربون"
            ],
            [
              "الدخل",
              "5 فولت، 2 أمبير (المحول المرفق)"
            ],
            [
              "الخرج للسخان",
              "3 فولت، حتى 2 أمبير"
            ],
            [
              "يعمل مع",
              "سخانات بمدخل كهرباء أو بطاريات C / D"
            ],
            [
              "الاستخدام",
              "داخل المنزل فقط"
            ],
            [
              "محتويات العلبة",
              "الجهاز بكابله، المحول، بدائل البطاريات، كابل Y، الدليل"
            ],
            [
              "صنع في",
              "مصر"
            ]
          ],
          "installSubtitle": "حوالي عشر دقائق من غير أدوات. ضع المفتاح على OFF وافصل المحول قبل توصيل أي شيء.",
          "steps": [
            {
              "title": "اختر المكان",
              "description": "علّقه تحت السخان وشبكة التهوية ناحية الغرفة، بعيدًا عن الماء والبخار وبالقرب من فيشة جافة."
            },
            {
              "title": "وصّل السخان",
              "description": "سخان بمدخل كهرباء: وصّله مباشرة. سخان بطاريات: أخرج البطاريات واستخدم البدائل، الأحمر (+) والأسود (−)."
            },
            {
              "title": "شغّل واختبر",
              "description": "وصّل المحول، اختر PROTECT، انتظر حوالي 3 دقائق حتى تضيء اللمبة الخضراء، ثم افتح حنفية المياه الساخنة."
            }
          ],
          "ctaTitle": "ضيف طبقة أمان لسخانك",
          "ctaSubtitle": "Gas Guard One يراقب الغاز وأول أكسيد الكربون ويفصل السخان عندما يصبح الهواء غير آمن."
        },
        smartThermometerPro: {
          type: "ترمومتر ذكي لمياه الدش",
          name: "Mazboota Thermo X – ترمومتر الاستحمام الذكي",
          description: "Mazboota Thermo X هو مقياس رقمي ذكي لدرجة حرارة مياه الاستحمام يعمل تلقائيًا بدون بطاريات أو شحن. يعرض درجة حرارة المياه لحظة بلحظة، ويُصدر تنبيهًا فوريًا عند أي تغير مفاجئ في السخونة أو البرودة، ليمنحك تجربة استحمام أكثر أمانًا وراحة لك ولعائلتك.",
          shortDescription: "ترمومتر ذكي يعرض حرارة المياه وينبّهك لحماية العائلة",
          price: 975,
          originalPrice: 1500,
          features: [
            "عرض فوري لدرجة الحرارة",
            "مراقبة لحظية",
            "حماية للعائلة من الحروق",
            "سهولة التركيب",
            "مؤقّت استحمام مدمج",
            "تنبيه صوتي للأمان"
          ]
        },
        smartThermoB: {
          type: "ترمومتر ذكي لمياه الدش يعمل بالبطارية",
          name: "Mazboota Thermo-B – ترمومتر الاستحمام الذكي",
          description: "Mazboota Thermo-B هو ترمومتر رقمي ذكي مصمم ليمنحك تجربة استحمام أكثر أمانًا وراحة ووعيًا، مع الحفاظ على نفس الدقة والخصائص الذكية الموجودة في Thermo X ولكن بتصميم اقتصادي يعمل ببطارية 9V. يقيس درجة حرارة المياه ومدة الاستحمام لحظيًا بدقة عالية، لحمايتك من التغيرات المفاجئة في الحرارة أو الحروق أو الصدمات الباردة — مع تشغيل مستقر واعتمادية عالية بفضل نظام الطاقة المعتمد على البطارية. مزود بنظام تنبيه ذكي للحرارة، ومؤقت مدمج للدش، وشاشة LED بزاوية رؤية 45°، وتصميم آمن ومتين، مع تركيب بدون أدوات وتشغيل أوتوماتيكي بالكامل.",
          shortDescription: "ترمومتر ذكي يعمل ببطارية 9V مع قياس دقيق لدرجة الحرارة ومؤقت الاستحمام المدمج",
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
        outOfStock: "نفدت الكمية",
        comingSoon: "قريباً",
        quantity: "الكمية:",
        addToCart: "أضف للسلة",
        addedToCart: "تمت الإضافة للسلة ✓",
        buyNow: "اشتري الآن",
        notifyMe: "أبلغني عند التوفر",
        priceSoon: "السعر يُعلن قريباً",
        tagline: "اعرف حرارة المياه قبل ما تلسعك",
        deliveryFee: "+ {{fee}} {{currency}} توصيل",
        noBattery: "من غير بطاريات ولا شحن",
        battery: "يعمل ببطارية 9V",
        batteryDescription: "بطارية 9V تمنح تشغيلًا مستقرًا باستهلاك قليل وعمر طويل.",
        noTools: "تركّبه بنفسك من غير أدوات",
        warranty: "ضمان سنة",
        warrantyText: "ضمان شامل لراحة بالك.",
        photo: "صورة",
        shortNames: {
          smartThermometerPro: "Mazboota Thermo X",
          smartThermoB: "Mazboota Thermo-B",
          gasGuard: "Mazboota Gas Guard One",
          heaterInsulator: "Mazboota Shock Guard"
        },
        notFound: "المنتج غير موجود",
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
            burnProtection: "تنبيه واضح قبل الحروق والصدمات الباردة",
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
        tax: "رسوم التوصيل",
        total: "المجموع الكلي",
        placeOrder: "تأكيد الطلب",
        processing: "جاري المعالجة...",
        secureCheckout: "إتمام الشراء",
        noPayment: "لا توجد معالجة دفع - سيتم حفظ تفاصيل الطلب",
        contactPayment: "سنتواصل معك للدفع والشحن",
        orderSuccess: "تم إرسال الطلب!",
        orderFailed: "لم يتم إرسال طلبك. تأكد من اتصالك بالإنترنت ثم حاول مرة أخرى.",
        contactUs: "أو تواصل معنا على فيسبوك",
        orderSuccessMessage: "شكراً لك على طلبك. سنتواصل معك قريباً بتفاصيل الشحن.",
        redirecting: "إعادة توجيه إلى الصفحة الرئيسية خلال 3 ثوانٍ...",
        orderError: "فشل في إرسال الطلب. يرجى المحاولة مرة أخرى."
      },
      // Common

      order: {
        "yourDetails": "بياناتك",
        "mobile": "رقم الموبايل",
        "phoneError": "اكتب رقم موبايل مصري، 11 رقم يبدأ بـ 01.",
        "address": "عنوان التوصيل",
        "area": "المدينة / المنطقة",
        "street": "الشارع ورقم العمارة والشقة",
        "notes": "ملاحظات للتوصيل",
        "payment": "طريقة الدفع",
        "cod": "الدفع عند الاستلام",
        "codHint": "ادفع كاش لما الطلب يوصلك.",
        "received": "استلمنا طلبك!",
        "number": "رقم الطلب",
        "payOnDelivery": "ادفع {{total}} كاش عند الاستلام",
        "willCall": "هنتواصل معاك على {{phone}} لتأكيد الطلب.",
        "sentEmail": "بعتنالك إيصال الطلب على {{email}}.",
        "sentWhatsapp": "بعتنالك تأكيد على واتساب {{phone}}.",
        "sentBoth": "بعتنالك الإيصال على {{email}} وتأكيد على واتساب {{phone}}.",
        "saveReceipt": "احفظ / اطبع الإيصال",
        "backHome": "الرجوع للرئيسية"
      },
      common: {
        loading: "جاري التحميل...",
        error: "خطأ",
        success: "نجح",
        required: "مطلوب",
        optional: "اختياري"
      }
      ,
      footer: {
        title: "مظبوطة هي علامة تجارية متخصصة تقدم أجهزة استحمام ذكية تعرض درجة حرارة المياه وتنبّهك عند تغيرها، لتجربة استحمام أكثر أمانًا لجميع أفراد الأسرة.",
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

// Keep the page direction in step with the language, including on reload
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
  document.documentElement.dir = i18n.dir(lng);
});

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
      // Arabic (from index.html) unless the visitor switched language themselves.
      // The browser language is ignored on purpose.
      order: ['localStorage', 'htmlTag'],
      // New key, so English saved earlier by auto-detection does not stick
      lookupLocalStorage: 'mazboota_lang',
      caches: ['localStorage'],
      // a browser set to ar-EG should get 'ar'
      convertDetectedLanguage: (lng) => lng.split('-')[0]
    }
  });

export default i18n;

