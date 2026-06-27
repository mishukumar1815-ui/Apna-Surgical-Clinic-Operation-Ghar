const services = [
  ["General Surgery", "Safe surgical consultation and care planning for common surgical conditions.", "+"],
  ["Minor & Major Operations", "Prepared operation support with sterile process and attentive observation.", "OR"],
  ["Emergency Care", "Fast first response for injuries, pain, wounds, and urgent health needs.", "!"],
  ["24x7 Ambulance Service", "Reliable emergency transport support available day and night.", "A"],
  ["OPD Consultation", "Clear medical guidance, diagnosis support, and practical treatment advice.", "D"],
  ["Dressing & Wound Care", "Clean dressing, wound review, and recovery-focused follow-up care.", "W"],
  ["IV Fluids & Injections", "Supervised injections, fluids, and essential clinic procedures.", "IV"],
  ["First Aid", "Immediate support for cuts, burns, sprains, fever, and basic trauma care.", "FA"],
  ["Health Checkups", "Routine vitals, screening support, and preventive health guidance.", "HC"],
  ["Patient Observation", "Short-stay monitoring for patients needing watchful clinical attention.", "PO"],
];

const features = [
  ["Affordable Treatment", "Cost-conscious care plans for families."],
  ["Experienced Medical Staff", "Skilled guidance with patient-first attention."],
  ["Modern Equipment", "Essential tools for safer clinic procedures."],
  ["Hygienic Environment", "Clean spaces and careful infection control."],
  ["Emergency Support", "Quick response for urgent medical situations."],
  ["24x7 Availability", "Round-the-clock access when care cannot wait."],
  ["Friendly Patient Care", "Respectful communication and family support."],
  ["Ambulance Facility", "Emergency transport assistance when needed."],
];

const doctors = [
  {
    name: "Dr. A. Kumar",
    qualification: "MBBS, MS",
    specialization: "General Surgery",
    experience: "12+ years experience",
  },
  {
    name: "Dr. P. Singh",
    qualification: "MBBS",
    specialization: "Emergency & OPD Care",
    experience: "9+ years experience",
  },
  {
    name: "Dr. R. Sharma",
    qualification: "BAMS, Clinical Care",
    specialization: "Patient Observation",
    experience: "8+ years experience",
  },
];

const testimonials = [
  ["Very helpful clinic staff. Treatment was explained clearly and charges were reasonable.", "Ramesh Kumar"],
  ["The emergency support was quick, and the team handled my father with care.", "Sunita Devi"],
  ["Clean clinic, good dressing care, and polite behavior from everyone.", "Md. Imran"],
  ["Affordable consultation and proper follow-up. Good option for nearby families.", "Priya Kumari"],
  ["Ambulance response helped us reach care quickly at night.", "Sanjay Prasad"],
  ["Doctors listen patiently and guide without unnecessary fear.", "Anjali Sinha"],
];

const gallery = [
  ["Clinic Reception", "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80"],
  ["Operation Theatre", "https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=900&q=80"],
  ["Ambulance", "https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?auto=format&fit=crop&w=900&q=80"],
  ["Waiting Area", "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=900&q=80"],
  ["Patient Care", "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80"],
  ["Medical Equipment", "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=900&q=80"],
];

const blogs = [
  {
    title: "When should a wound dressing be changed?",
    date: "Health Tip",
    image: "https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?auto=format&fit=crop&w=800&q=80",
    copy: "Keep wounds clean and visit a clinic if there is swelling, pus, fever, or increasing pain.",
  },
  {
    title: "What to do during a medical emergency",
    date: "Emergency Guide",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=800&q=80",
    copy: "Stay calm, call emergency help, avoid giving unknown medicines, and keep patient details ready.",
  },
  {
    title: "Why routine health checkups matter",
    date: "Preventive Care",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    copy: "Regular vitals and screening can detect health risks early and help families plan care sooner.",
  },
];

const faqs = [
  ["Is Apna Surgical Clinic open at night?", "Yes. The clinic highlights 24x7 emergency support and ambulance availability."],
  ["Can I book an appointment online?", "Yes. Use the appointment form and the clinic team can follow up for confirmation."],
  ["Do you provide ambulance service?", "Yes. A 24x7 ambulance service is shown for emergency support."],
  ["What should I bring for consultation?", "Bring previous prescriptions, reports, medicines, and any known allergy information."],
  ["Is this content final medical advice?", "No. The website content is informational. Patients should consult the doctor for personal medical advice."],
];

const renderCards = () => {
  const servicesGrid = document.querySelector("#servicesGrid");
  servicesGrid.innerHTML = services
    .map(
      ([title, copy, icon]) => `
        <article class="service-card reveal">
          <span class="icon" aria-hidden="true">${icon}</span>
          <h3>${title}</h3>
          <p>${copy}</p>
        </article>
      `
    )
    .join("");

  document.querySelector("#featuresGrid").innerHTML = features
    .map(
      ([title, copy]) => `
        <article class="feature-card reveal">
          <span class="icon" aria-hidden="true">✓</span>
          <h3>${title}</h3>
          <p>${copy}</p>
        </article>
      `
    )
    .join("");

  document.querySelector("#doctorsGrid").innerHTML = doctors
    .map(
      (doctor) => `
        <article class="doctor-card reveal">
          <div class="doctor-photo" aria-hidden="true">${doctor.name.split(" ")[1][0]}</div>
          <h3>${doctor.name}</h3>
          <strong>${doctor.qualification}</strong>
          <p>${doctor.specialization}</p>
          <p>${doctor.experience}</p>
        </article>
      `
    )
    .join("");

  document.querySelector("#testimonialsGrid").innerHTML = testimonials
    .map(
      ([quote, name]) => `
        <article class="testimonial-card reveal">
          <div class="rating" aria-label="5 out of 5 stars">★★★★★</div>
          <blockquote>${quote}</blockquote>
          <cite>${name}</cite>
        </article>
      `
    )
    .join("");

  document.querySelector("#galleryGrid").innerHTML = gallery
    .map(
      ([title, image]) => `
        <figure class="gallery-item reveal">
          <img src="${image}" alt="${title} at Apna Surgical Clinic" loading="lazy" />
          <span>${title}</span>
        </figure>
      `
    )
    .join("");

  document.querySelector("#blogGrid").innerHTML = blogs
    .map(
      (blog) => `
        <article class="blog-card reveal">
          <img src="${blog.image}" alt="${blog.title}" loading="lazy" />
          <time>${blog.date}</time>
          <h3>${blog.title}</h3>
          <p>${blog.copy}</p>
        </article>
      `
    )
    .join("");

  document.querySelector("#faqList").innerHTML = faqs
    .map(
      ([question, answer], index) => `
        <article class="faq-item reveal ${index === 0 ? "active" : ""}">
          <button class="faq-question" type="button" aria-expanded="${index === 0}">
            ${question}
            <span aria-hidden="true">${index === 0 ? "-" : "+"}</span>
          </button>
          <div class="faq-answer">${answer}</div>
        </article>
      `
    )
    .join("");
};

const setupMenu = () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelectorAll(".nav-links a");

  menuButton.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("menu-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
};

const setupReveal = () => {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
};

const setupFaq = () => {
  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const isActive = item.classList.toggle("active");
      button.setAttribute("aria-expanded", String(isActive));
      button.querySelector("span").textContent = isActive ? "-" : "+";
    });
  });
};

const setupFloatingButtons = () => {
  const topButton = document.querySelector(".top");

  window.addEventListener("scroll", () => {
    topButton.classList.toggle("visible", window.scrollY > 550);
  });

  topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
};

const setupForm = () => {
  const form = document.querySelector(".appointment-form");
  const status = form.querySelector(".form-status");
  const button = form.querySelector("button");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const originalText = button.textContent;
    const formData = new FormData(form);

    if (formData.get("website")) {
      form.reset();
      return;
    }

    const config = window.APNA_SUPABASE || {};
    const hasSupabaseConfig =
      config.url &&
      config.anonKey &&
      !config.url.includes("YOUR_PROJECT_REF") &&
      !config.anonKey.includes("YOUR_SUPABASE");

    if (!window.supabase || !hasSupabaseConfig) {
      status.textContent = "Supabase is not configured yet. Add your project URL and public key in assets/js/supabase-config.js.";
      status.className = "form-status full error";
      return;
    }

    const supabaseClient = window.supabase.createClient(config.url, config.anonKey);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      phone_number: String(formData.get("phone") || "").trim(),
      age: formData.get("age") ? Number(formData.get("age")) : null,
      gender: String(formData.get("gender") || "").trim() || null,
      service_required: String(formData.get("service") || "").trim(),
      preferred_date: formData.get("date") || null,
      message: String(formData.get("message") || "").trim() || null,
    };

    button.textContent = "Submitting...";
    button.disabled = true;
    status.textContent = "";
    status.className = "form-status full";

    const { error } = await supabaseClient.from("appointment_requests").insert(payload);

    if (error) {
      status.textContent = "Could not submit appointment request. Please call the clinic or try again.";
      status.className = "form-status full error";
      button.textContent = originalText;
      button.disabled = false;
      return;
    }

    form.reset();
    status.textContent = "Appointment request submitted. Our team will contact you soon.";
    status.className = "form-status full success";
    button.textContent = originalText;
    button.disabled = false;
  });
};

window.addEventListener("load", () => {
  window.setTimeout(() => {
    document.querySelector(".loader").classList.add("hidden");
  }, 450);
});

renderCards();
setupMenu();
setupReveal();
setupFaq();
setupFloatingButtons();
setupForm();
