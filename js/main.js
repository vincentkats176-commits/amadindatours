


document.addEventListener("DOMContentLoaded", function () {

  
  document.querySelector("#year").textContent = new Date().getFullYear();


  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-links");

  menuButton.addEventListener("click", function () {
    menu.classList.toggle("open");     
  });


  const topButton = document.querySelector("#toTop");

  window.addEventListener("scroll", function () {
   
    topButton.classList.toggle("show", window.scrollY > 500);
  });

  topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });


  const watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {                  
        entry.target.classList.add("visible");
        watcher.unobserve(entry.target);          
      }
    });
  });

  document.querySelectorAll(".reveal").forEach(function (item) {
    watcher.observe(item);
  });


  const numbers = document.querySelectorAll("[data-count]");

  const counterWatcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;            

      const element = entry.target;
      const goal = Number(element.dataset.count);   
      const suffix = element.dataset.suffix;        
      let current = 0;

     
      const timer = setInterval(function () {
        current = current + goal / 50;
        if (current >= goal) {
          current = goal;
          clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString() + suffix;
      }, 30);

      counterWatcher.unobserve(element);
    });
  });

  numbers.forEach(function (n) { counterWatcher.observe(n); });


 
  document.querySelectorAll(".faq-item").forEach(function (item) {
    item.querySelector(".faq-q").addEventListener("click", function () {
      item.classList.toggle("open");
    });
  });



  const photos = document.querySelectorAll(".gallery-item");

  if (photos.length > 0) {            

    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        filterButtons.forEach(function (b) { b.classList.remove("active"); });
        button.classList.add("active");

        const choice = button.dataset.filter;      
        photos.forEach(function (photo) {
          const hide = choice !== "all" && photo.dataset.cat !== choice;
          photo.classList.toggle("hide", hide);
        });
      });
    });

    const lightbox = document.querySelector(".lightbox");
    const bigImage = lightbox.querySelector("img");
    const bigCaption = lightbox.querySelector(".lb-caption");
    let current = 0;                      

    function showPhoto(number) {
      const list = Array.from(photos).filter(function (p) {
        return !p.classList.contains("hide");       
      });
      current = (number + list.length) % list.length;   
      bigImage.src = list[current].querySelector("img").src;
      bigCaption.textContent = list[current].querySelector(".caption").textContent;
    }

    photos.forEach(function (photo) {
      photo.addEventListener("click", function () {
        const list = Array.from(photos).filter(function (p) {
          return !p.classList.contains("hide");
        });
        showPhoto(list.indexOf(photo));
        lightbox.classList.add("open");
      });
    });

    lightbox.querySelector(".lb-close").addEventListener("click", function () {
      lightbox.classList.remove("open");
    });
    lightbox.querySelector(".lb-prev").addEventListener("click", function () {
      showPhoto(current - 1);
    });
    lightbox.querySelector(".lb-next").addEventListener("click", function () {
      showPhoto(current + 1);
    });
  }


 
  const form = document.querySelector("#contactForm");

  if (form) {                                   

    function getError(input) {
      if (input.name === "name" && input.value.trim().length < 2) {
        return "Please enter your name.";
      }
      if (input.name === "email" && !input.value.includes("@")) {
        return "Please enter a valid email address.";
      }
      if (input.name === "message" && input.value.trim().length < 10) {
        return "Message should be at least 10 characters.";
      }
      return "";
    }

  
    function checkField(field) {
      const input = field.querySelector("input, textarea");
      const message = getError(input);
      field.classList.toggle("invalid", message !== "");
      field.querySelector(".error").textContent = message;
      return message === "";
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();                     

      let allGood = true;

      form.querySelectorAll(".field.required").forEach(function (field) {
        if (!checkField(field)) allGood = false;
      });

      if (allGood) {
        const success = form.querySelector(".form-success");
        success.style.display = "block";           
        form.reset();                          
      }
    });
  }
});
