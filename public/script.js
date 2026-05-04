const onboardSteps = {
    2: { icon: "badge", label: "Cuenta Digital", title: "Crea tu cuenta COOPERA", desc: "Registro de nombre, correo y validación bajo estándares de seguridad bancaria.", action: "Continuar a Validación" },
    3: { icon: "verified_user", label: "Explicación", title: "Activación de su acceso", desc: "Para productos financieros, su solicitud será gestionada por la entidad cooperativa participante de forma segura.", action: "Aceptar y Continuar" },
    4: { icon: "fingerprint", label: "Identidad", title: "Validación de Identidad", desc: "Carga de documentos y prueba de biometría facial para la prevención de fraudes y robo de identidad.", action: "Iniciar Validación" },
    5: { icon: "description", label: "Paquete", title: "Paquete de Afiliación", desc: "Resumen detallado de sus derechos, obligaciones y aportaciones al ecosistema cooperativo.", action: "Revisar y Firmar" },
    6: { icon: "account_balance", label: "Producto", title: "Evaluación de Perfil", desc: "Solicite su producto financiero. La evaluación se realizará conforme a las políticas de riesgo vigentes.", action: "Solicitar Evaluación" },
    7: { icon: "mark_email_read", label: "Activación", title: "Solicitud en Proceso", desc: "Su activación está siendo procesada. Recibirá una notificación en su correo cuando esté lista para su uso.", action: "Finalizar y Volver" }
};

const solData = {
    productor: {
        title: "Soluciones para Productores",
        text: "Muchos pequeños negocios enfrentan barreras de acceso; COOPERA le acompaña con herramientas para el usuario real.",
        items: [
            { icon: "payments", label: "Crédito Productor Ciclo", desc: "Para insumos, cosecha y acopio." },
            { icon: "analytics", label: "Trazabilidad de Ventas", desc: "Registra producción y accede a mercados." }
        ]
    },
    comerciante: {
        title: "Soluciones para Comerciantes",
        text: "Herramientas digitales modulares para ordenar la operación diaria de su negocio.",
        items: [
            { icon: "point_of_sale", label: "Caja Digital COOPERA", desc: "Ventas y gastos desde su móvil." },
            { icon: "inventory", label: "Inventario Inteligente", desc: "Control de existencias y alertas." }
        ]
    },
    estudiante: {
        title: "Soluciones para Estudiantes",
        text: "Acceda digitalmente a productos financieros ofrecidos por la entidad cooperativa participante.",
        items: [
            { icon: "school", label: "Crédito Estudiante", desc: "Apoyo para formación técnica y tecnología." },
            { icon: "savings", label: "Ahorro Meta", desc: "Planifique su futuro con aportaciones." }
        ]
    },
    cooperativa: {
        title: "Soluciones B2B",
        text: "Modernización gradual y transformación digital para el sector cooperativo.",
        items: [
            { icon: "hub", label: "ERP Cooperativo", desc: "Gestión integral de asociados y cartera." },
            { icon: "groups", label: "Onboarding Digital", desc: "Digitalización de ingreso de miembros." }
        ]
    }
};

function showView(viewId) {
    // Hide all views
    document.querySelectorAll('.view-content').forEach(v => v.classList.remove('active'));
    
    // Show target view
    const target = document.getElementById('view-' + viewId);
    if (target) target.classList.add('active');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update Nav Links
    document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.toggle('active', l.getAttribute('data-view') === viewId);
    });

    // Handle Header/Footer visibility
    const header = document.querySelector('header');
    const footer = document.getElementById('main-footer');
    
    if (viewId === 'login') {
        if(header) header.style.display = 'none';
        if(footer) footer.style.display = 'none';
    } else {
        if(header) header.style.display = 'flex';
        if(footer) footer.style.display = 'block';
    }
}

function toggleDrawer() {
    const d = document.getElementById('drawer');
    const b = document.getElementById('drawer-backdrop');
    if(d && b) {
        d.classList.toggle('translate-x-full');
        b.classList.toggle('hidden');
    }
}

function filterSol(type) {
    const content = document.getElementById('sol-content');
    const data = solData[type];
    if(!content || !data) return;

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-filter') === type);
    });

    content.innerHTML = `
        <div class="space-y-8 animate-view-in">
            <h2 class="text-3xl md:text-4xl font-black text-primary">${data.title}</h2>
            <p class="text-base md:text-lg text-text-dim leading-relaxed">${data.text}</p>
            <div class="space-y-4">
                ${data.items.map(i => `
                    <div class="p-6 bg-white rounded-3xl border flex gap-6 items-start shadow-sm hover:border-primary/20 transition-all">
                        <span class="material-symbols-outlined text-primary text-3xl">${i.icon}</span>
                        <div>
                            <h4 class="font-bold text-lg">${i.label}</h4>
                            <p class="text-sm text-text-dim">${i.desc}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="bg-primary p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] text-white flex flex-col justify-center relative overflow-hidden">
            <div class="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-16 -translate-y-16"></div>
            <h3 class="text-2xl md:text-3xl font-black mb-6 italic">¿Le interesa?</h3>
            <p class="text-sm opacity-70 mb-8 leading-relaxed">Únete al ecosistema COOPERA y transforme la gestión de su negocio hoy mismo con herramientas diseñadas para el usuario real.</p>
            <button onclick="showView('onboarding')" class="bg-accent text-slate-900 py-5 rounded-2xl font-black shadow-xl hover:scale-105 transition-all text-lg btn-glow">Iniciar Registro Digital</button>
        </div>
    `;
}

function nextStep(step) {
    const content = document.getElementById('onboard-content');
    const label = document.getElementById('step-label');
    const dots = document.getElementById('step-dots');
    
    if(!content || !label || !dots) return;
    if (step > 7) { showView('home'); return; }

    const data = onboardSteps[step];
    label.innerText = `Paso ${step}: ${data.label}`;
    
    dots.innerHTML = '';
    for(let i=1; i<=7; i++) {
        const dot = document.createElement('span');
        dot.className = `step-dot ${i === step ? 'active' : ''}`;
        dots.appendChild(dot);
    }

    let innerHTML = '';

    if (step === 2) {
        // Digital Account Registration
        innerHTML = `
            <div class="animate-view-in max-w-xl mx-auto py-6">
                <div class="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mx-auto mb-8">
                    <span class="material-symbols-outlined text-3xl">${data.icon}</span>
                </div>
                <h3 class="text-2xl md:text-3xl font-black mb-4 tracking-tight text-slate-900">${data.title}</h3>
                <p class="text-base text-text-dim mb-10 leading-relaxed">${data.desc}</p>
                
                <form onsubmit="return false;" class="space-y-6 text-left mb-10">
                    <div class="space-y-2">
                        <label class="text-[10px] font-black uppercase tracking-widest text-primary/60 ml-4">Nombre Completo (Según Documento)</label>
                        <input type="text" class="form-input" placeholder="Ej. Juan Pérez" aria-label="Nombre">
                    </div>
                    <div class="space-y-2">
                        <label class="text-[10px] font-black uppercase tracking-widest text-primary/60 ml-4">Correo Electrónico / Teléfono Móvil</label>
                        <input type="text" class="form-input" placeholder="juan@ejemplo.com" aria-label="Contacto">
                    </div>
                    <div class="space-y-2">
                        <label class="text-[10px] font-black uppercase tracking-widest text-primary/60 ml-4">Contraseña de Seguridad</label>
                        <input type="password" class="form-input" placeholder="••••••••" aria-label="Contraseña">
                    </div>
                </form>

                <button onclick="nextStep(3)" class="bg-primary text-white px-12 py-5 rounded-2xl font-black shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-lg w-full flex items-center justify-center gap-3">
                    ${data.action}
                    <span class="material-symbols-outlined">east</span>
                </button>
            </div>
        `;
    } else if (step === 3) {
        // Transparency Screen (PDF Page 16)
        innerHTML = `
            <div class="animate-view-in max-w-2xl mx-auto py-6">
                <div class="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mx-auto mb-8">
                    <span class="material-symbols-outlined text-3xl">verified_user</span>
                </div>
                <h3 class="text-2xl md:text-3xl font-black mb-6 tracking-tight text-slate-900">Activación de su acceso cooperativo</h3>
                <p class="text-base text-text-dim mb-8 leading-relaxed text-left bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    "Para activar productos financieros dentro de COOPERA, su solicitud será gestionada por la entidad cooperativa participante. Esto puede requerir su <b>afiliación como asociado/aportante</b>, la aceptación de documentos cooperativos y la validación de identidad. ETICOPAY, S.A. provee la plataforma tecnológica que facilita este proceso."
                </p>
                <div class="space-y-4 mb-10">
                    <label class="flex gap-4 items-start text-left cursor-pointer group">
                        <input type="checkbox" class="mt-1.5 rounded border-slate-300 text-primary focus:ring-primary">
                        <span class="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">Entiendo que estoy iniciando un proceso de afiliación cooperativa y acepto los términos de transparencia.</span>
                    </label>
                </div>
                <button onclick="nextStep(4)" class="bg-primary text-white px-12 py-5 rounded-2xl font-black shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-lg w-full flex items-center justify-center gap-3">
                    Aceptar y Continuar
                    <span class="material-symbols-outlined">east</span>
                </button>
            </div>
        `;
    } else if (step === 4) {
        // Identity Validation (Simulation)
        innerHTML = `
            <div class="animate-view-in max-w-xl mx-auto py-6">
                <div class="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mx-auto mb-8">
                    <span class="material-symbols-outlined text-3xl">fingerprint</span>
                </div>
                <h3 class="text-2xl md:text-3xl font-black mb-4 tracking-tight text-slate-900">Validación de Identidad</h3>
                <p class="text-base text-text-dim mb-10 leading-relaxed">Prepare su documento de identidad original y asegúrese de estar en un lugar con buena iluminación para la prueba de vida.</p>
                
                <div class="grid grid-cols-2 gap-4 mb-10">
                    <div class="p-6 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center gap-4 hover:border-primary/40 transition-colors cursor-pointer group">
                        <span class="material-symbols-outlined text-4xl text-slate-300 group-hover:text-primary transition-colors">add_a_photo</span>
                        <span class="text-xs font-black uppercase tracking-widest text-slate-400">Frontal ID</span>
                    </div>
                    <div class="p-6 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center gap-4 hover:border-primary/40 transition-colors cursor-pointer group">
                        <span class="material-symbols-outlined text-4xl text-slate-300 group-hover:text-primary transition-colors">face</span>
                        <span class="text-xs font-black uppercase tracking-widest text-slate-400">Prueba de Vida</span>
                    </div>
                </div>

                <button onclick="nextStep(5)" class="bg-primary text-white px-12 py-5 rounded-2xl font-black shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-lg w-full flex items-center justify-center gap-3">
                    Iniciar Captura Segura
                    <span class="material-symbols-outlined">camera</span>
                </button>
            </div>
        `;
    } else if (step === 5) {
        // Digital Signature / OTP (PDF Page 17)
        innerHTML = `
            <div class="animate-view-in max-w-xl mx-auto py-6">
                <div class="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mx-auto mb-8">
                    <span class="material-symbols-outlined text-3xl">history_edu</span>
                </div>
                <h3 class="text-2xl md:text-3xl font-black mb-4 tracking-tight text-slate-900">Firma del Paquete Digital</h3>
                <p class="text-base text-text-dim mb-8 leading-relaxed">Hemos enviado un código de seguridad de 6 dígitos a su teléfono registrado para autorizar la firma del contrato.</p>
                
                <div class="flex justify-center gap-3 mb-10">
                    ${[1,2,3,4,5,6].map(() => `<input type="text" maxlength="1" class="w-12 h-16 text-center text-2xl font-black rounded-xl border-2 border-slate-100 focus:border-primary focus:ring-0">`).join('')}
                </div>

                <div class="text-left bg-blue-50/50 p-6 rounded-2xl border border-blue-100/50 mb-10">
                    <h4 class="text-xs font-black uppercase tracking-widest text-blue-900/60 mb-2 flex items-center gap-2">
                        <span class="material-symbols-outlined text-sm">info</span> Documento a firmar
                    </h4>
                    <p class="text-xs text-blue-900/70 font-medium">Contrato de Afiliación Cooperativa - V.2026.05.04.pdf</p>
                </div>

                <button onclick="nextStep(6)" class="bg-primary text-white px-12 py-5 rounded-2xl font-black shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-lg w-full flex items-center justify-center gap-3">
                    Confirmar Firma Digital
                    <span class="material-symbols-outlined">draw</span>
                </button>
            </div>
        `;
    } else if (step === 6) {
        // Product Selection (PDF Page 16)
        innerHTML = `
            <div class="animate-view-in max-w-2xl mx-auto py-6">
                <div class="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mx-auto mb-8">
                    <span class="material-symbols-outlined text-3xl">shopping_cart_checkout</span>
                </div>
                <h3 class="text-2xl md:text-3xl font-black mb-4 tracking-tight text-slate-900">Solicitud de Producto</h3>
                <p class="text-base text-text-dim mb-10 leading-relaxed">Seleccione el producto financiero o herramienta digital que desea activar inicialmente.</p>
                
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-left">
                    <div class="p-5 border-2 border-slate-100 rounded-2xl hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group">
                        <h4 class="font-black text-sm mb-1 group-hover:text-primary transition-colors">Cuenta Cooperativa Digital</h4>
                        <p class="text-[10px] text-text-dim uppercase tracking-wider">Ahorro y Transacciones</p>
                    </div>
                    <div class="p-5 border-2 border-slate-100 rounded-2xl hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group">
                        <h4 class="font-black text-sm mb-1 group-hover:text-primary transition-colors">Crédito Productor / Comercio</h4>
                        <p class="text-[10px] text-text-dim uppercase tracking-wider">Capital de Trabajo</p>
                    </div>
                    <div class="p-5 border-2 border-slate-100 rounded-2xl hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group">
                        <h4 class="font-black text-sm mb-1 group-hover:text-primary transition-colors">ERP Lite COOPERA</h4>
                        <p class="text-[10px] text-text-dim uppercase tracking-wider">Herramienta de Gestión</p>
                    </div>
                    <div class="p-5 border-2 border-slate-100 rounded-2xl hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group">
                        <h4 class="font-black text-sm mb-1 group-hover:text-primary transition-colors">Tarjeta de Débito</h4>
                        <p class="text-[10px] text-text-dim uppercase tracking-wider">Acceso a Fondos</p>
                    </div>
                </div>

                <button onclick="nextStep(7)" class="bg-primary text-white px-12 py-5 rounded-2xl font-black shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-lg w-full flex items-center justify-center gap-3">
                    Continuar con la Solicitud
                    <span class="material-symbols-outlined">east</span>
                </button>
            </div>
        `;
    } else {
        // Default generic step layout (used for step 2 and step 7)
        innerHTML = `
            <div class="animate-view-in max-w-xl mx-auto py-10">
                <div class="w-20 h-20 bg-primary/5 text-primary rounded-3xl flex items-center justify-center mx-auto mb-10">
                    <span class="material-symbols-outlined text-4xl">${data.icon}</span>
                </div>
                <h3 class="text-3xl md:text-4xl font-black mb-6 tracking-tight text-slate-900">${data.title}</h3>
                <p class="text-[var(--body-lg)] text-text-dim mb-12 leading-relaxed">${data.desc}</p>
                <div class="flex flex-col gap-4">
                    <button onclick="nextStep(${step + 1})" class="bg-primary text-white px-12 py-5 rounded-2xl font-black shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-lg w-full flex items-center justify-center gap-3">
                        ${data.action}
                        <span class="material-symbols-outlined">east</span>
                    </button>
                    <button onclick="showView('home')" class="text-[10px] font-black uppercase tracking-widest text-text-dim hover:text-primary transition-all py-4">
                        Cancelar registro y volver
                    </button>
                </div>
            </div>
        `;
    }

    content.innerHTML = innerHTML;
}

function showSolution(type) { 
    showView('soluciones'); 
    setTimeout(() => filterSol(type), 100);
}

// Ensure Tailwind is configured for custom fonts and colors if used in external scripts
// though tailwind classes are strings here.

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    showView('home');
    filterSol('productor');
});