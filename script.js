document.addEventListener("DOMContentLoaded", () => {

    // 1. Auto-Load 8 High Quality Bike & Spare Parts Photos
    const galleryGrid = document.getElementById("galleryGrid");
    
    const autoImages = [
        "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1558980664-3a031cf67ea8?auto=format&fit=crop&w=600&q=80"
    ];

    autoImages.forEach(imgUrl => {
        const item = document.createElement("div");
        item.classList.add("gallery-item");
        item.innerHTML = `<img src="${imgUrl}" alt="Shree Shyam Auto Parts Shujalpur" loading="lazy">`;
        galleryGrid.appendChild(item);
    });

    // 2. 3D Card Interactive Tilt
    const heroCard = document.getElementById("heroCard");

    if (heroCard) {
        document.addEventListener("mousemove", (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 30;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 30;
            heroCard.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
    }

    // 3. Direct WhatsApp Booking to Shiv Mewada (7067270804)
    const bookingForm = document.getElementById("bookingForm");

    bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("custName").value;
        const phone = document.getElementById("custPhone").value;
        const bike = document.getElementById("bikeModel").value;
        const service = document.getElementById("serviceType").value;

        const ownerNumber = "917067270804";

        const message = `*Nayi Service Booking Request*%0A%0A` +
                        `*Gahak Ka Naam:* ${name}%0A` +
                        `*Mobile Number:* ${phone}%0A` +
                        `*Gadi Ka Naam:* ${bike}%0A` +
                        `*Kaam:* ${service}%0A%0A` +
                        `_Dukan: Shree Shyam Auto Parts, CM Rise Ke Paas, 6 No. Dukan, Shujalpur Mandi_`;

        const whatsappUrl = `https://wa.me/${ownerNumber}?text=${message}`;

        window.open(whatsappUrl, "_blank");
    });
});