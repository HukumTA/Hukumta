/**
 * View: Kontak
 */

import { showToast } from '../components/toast.js';

export function renderKontakView() {
  const inputCls = 'w-full px-5 py-3.5 rounded-full bg-slate-50 border border-slate-200 text-sm text-slate-900 outline-none focus:border-crimson-800';

  return `
    <div class="flex flex-col w-full">

      <!-- 1. HERO -->
      <section class="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-20 bg-transparent border-b border-slate-200/50">
        <div class="max-w-4xl mx-auto px-6 text-center space-y-6">
          <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
            Hubungi HUKUMTA, <span class="text-crimson-800">Kami Siap Membantu</span>
          </h1>
          <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-medium">
            Kunjungi pusat operasional kami atau kirim pesan lewat WhatsApp.
          </p>
        </div>
      </section>

      <!-- 2. KONTAK -->
      <section class="py-16 lg:py-24 bg-slate-50/50">
        <div class="max-w-7xl mx-auto px-6">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            <!-- Informasi -->
            <div class="lg:col-span-5 space-y-6">
              <div class="bg-white p-8 rounded-[2rem] shadow-md border border-slate-200 space-y-6">
                <h3 class="text-2xl text-slate-900 font-extrabold">Pusat Operasional</h3>

                <div class="space-y-5 text-sm text-slate-600">
                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-crimson-800 text-white flex items-center justify-center shrink-0 shadow-md">
                      <i data-lucide="building-2" class="w-6 h-6"></i>
                    </div>
                    <div>
                      <h5 class="text-base text-slate-900 font-bold">Kantor HUKUMTA Makassar</h5>
                      <p class="mt-0.5 leading-relaxed">Jl. Daeng Ramang, Perum. Permata Sudiang Raya Blok L6, No. 17, Kel. Laikang, Kec. Biringkanaya, Kota Makassar, Sulawesi Selatan</p>
                    </div>
                  </div>

                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-amber-50 text-gold-600 flex items-center justify-center shrink-0">
                      <i data-lucide="phone-call" class="w-6 h-6"></i>
                    </div>
                    <div>
                      <h5 class="text-base text-slate-900 font-bold">WhatsApp Admin</h5>
                      <p class="mt-0.5 text-slate-500">Nomor WhatsApp admin akan segera diperbarui.</p>
                    </div>
                  </div>

                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <i data-lucide="mail" class="w-6 h-6"></i>
                    </div>
                    <div>
                      <h5 class="text-base text-slate-900 font-bold">Email</h5>
                      <p class="mt-0.5">
                        <a href="mailto:hukumta.unhas@gmail.com" class="hover:text-crimson-800 transition-colors">hukumta.unhas@gmail.com</a>
                      </p>
                    </div>
                  </div>

                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <i data-lucide="instagram" class="w-6 h-6"></i>
                    </div>
                    <div>
                      <h5 class="text-base text-slate-900 font-bold">Instagram</h5>
                      <p class="mt-1">
                        <a href="https://www.instagram.com/hukumta/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-crimson-800 hover:text-crimson-900 font-bold underline decoration-crimson-300 hover:decoration-crimson-800 underline-offset-4 transition-colors">
                          <span>@hukumta</span>
                          <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                        </a>
                      </p>
                    </div>
                  </div>

                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-amber-50 text-gold-600 flex items-center justify-center shrink-0">
                      <i data-lucide="clock" class="w-6 h-6"></i>
                    </div>
                    <div>
                      <h5 class="text-base text-slate-900 font-bold">Jam Operasional</h5>
                      <p class="mt-0.5">Senin – Jumat: 08.30 – 18.00 WITA</p>
                      <p>Sabtu: 09.00 – 14.00 WITA (dengan janji temu)</p>
                    </div>
                  </div>
                </div>

                <div>
                  <a href="#/konsultasi" class="inline-flex items-center justify-center w-full px-5 py-3.5 bg-crimson-800 hover:bg-crimson-900 text-white text-sm font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                    <span>Konsultasi Online</span>
                    <i data-lucide="arrow-right" class="w-4 h-4 ml-2"></i>
                  </a>
                </div>
              </div>

              <!-- Google Maps Embed -->
              <div class="rounded-[2rem] overflow-hidden shadow-lg border border-slate-200 bg-white">
                <div class="h-64 w-full bg-slate-200">
                  <iframe
                    title="Peta Lokasi Kantor HUKUMTA Makassar"
                    src="https://www.google.com/maps?q=-5.0985903,119.525018&hl=id&z=17&output=embed"
                    class="w-full h-full border-0"
                    loading="lazy"
                    allowfullscreen
                    referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
                <div class="p-4 flex items-center justify-between gap-3 bg-white border-t border-slate-100">
                  <span class="text-xs font-semibold text-slate-600 leading-snug">Perum. Permata Sudiang Raya Blok L6, No. 17, Makassar</span>
                  <a href="https://maps.app.goo.gl/4bMEUnBKCmas8txTA" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-full shrink-0 transition-colors">
                    <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
                    <span>Buka Maps</span>
                  </a>
                </div>
              </div>
            </div>

            <!-- Form pesan -->
            <div class="lg:col-span-7 bg-white p-8 sm:p-10 rounded-[2rem] shadow-md border border-slate-200 space-y-6">
              <h3 class="text-2xl text-slate-900 font-extrabold pb-4 border-b border-slate-100">Kirim Pesan</h3>

              <form id="spaInquiryForm" class="space-y-5">
                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1.5">Nama Lengkap *</label>
                  <input type="text" id="spaInqName" required placeholder="Bambang Sutrisno" class="${inputCls}">
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1.5">Pesan *</label>
                  <textarea id="spaInqMsg" required rows="5" placeholder="Tuliskan pertanyaan Anda..." class="w-full px-5 py-4 rounded-3xl bg-slate-50 border border-slate-200 text-sm text-slate-900 outline-none focus:border-crimson-800"></textarea>
                </div>
                <button type="submit" class="inline-flex items-center justify-center px-8 py-4 bg-crimson-800 hover:bg-crimson-900 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                  <span>Kirim via WhatsApp</span>
                  <i data-lucide="arrow-right" class="w-5 h-5 ml-2"></i>
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

    </div>
  `;
}

export function initKontakLogic() {
  const form = document.getElementById('spaInquiryForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('spaInqName').value.trim();
    const msg = document.getElementById('spaInqMsg').value.trim();

    const text = `Halo Tim HUKUMTA,\n\nSaya ingin berkonsultasi:\nNama: ${name}\nPesan: ${msg}\n\nMohon info lebih lanjut. Terima kasih!`;
    showToast('Membuka WhatsApp...');
    setTimeout(() => {
      window.open(`https://wa.me/6285398049013?text=${encodeURIComponent(text)}`, '_blank');
    }, 600);
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}