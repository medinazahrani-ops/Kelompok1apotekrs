// Logika JavaScript dipisahkan di bagian bawah
        document.addEventListener('DOMContentLoaded', () => {
            const fileInput = document.getElementById('resep_upload');
            const dropZone = document.getElementById('dropZone');
            const uploadPlaceholder = document.getElementById('uploadPlaceholder');
            const fileInfo = document.getElementById('fileInfo');
            const fileNameDisplay = document.getElementById('fileName');
            const form = document.getElementById('orderForm');
            const submitBtn = document.getElementById('submitBtn');

            // Menangani efek visual saat file ditarik (drag & drop)
            fileInput.addEventListener('dragenter', () => {
                dropZone.classList.add('border-blue-500', 'bg-blue-50');
            });

            fileInput.addEventListener('dragleave', () => {
                dropZone.classList.remove('border-blue-500', 'bg-blue-50');
            });

            // Menangani perubahan input file
            fileInput.addEventListener('change', (e) => {
                dropZone.classList.remove('border-blue-500', 'bg-blue-50');
                
                if (e.target.files && e.target.files.length > 0) {
                    const file = e.target.files[0];
                    
                    // Validasi ukuran file kasar (opsional) - contoh 5MB = 5 * 1024 * 1024
                    if (file.size > 5242880) {
                        alert("Ukuran file terlalu besar! Maksimal 5MB.");
                        fileInput.value = ''; // Reset input
                        return;
                    }

                    // Tampilkan nama file
                    fileNameDisplay.textContent = file.name;
                    uploadPlaceholder.classList.add('hidden');
                    fileInfo.classList.remove('hidden');
                    fileInfo.classList.add('flex');
                    dropZone.classList.add('border-green-400', 'bg-green-50/30');
                } else {
                    // Reset jika dibatalkan
                    uploadPlaceholder.classList.remove('hidden');
                    fileInfo.classList.add('hidden');
                    fileInfo.classList.remove('flex');
                    dropZone.classList.remove('border-green-400', 'bg-green-50/30');
                }
            });

            // Menangani submit form (Simulasi)
            form.addEventListener('submit', (e) => {
                e.preventDefault(); // Mencegah reload halaman
                
                // Ubah status tombol
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Memproses...';
                submitBtn.disabled = true;
                submitBtn.classList.add('opacity-75', 'cursor-not-allowed');

                // Simulasi proses jaringan selama 1.5 detik
                setTimeout(() => {
                    alert('Pesanan untuk Alex Johnson berhasil dikonfirmasi!');
                    // Kembalikan tombol ke keadaan semula
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
                }, 1500);
            });
        });