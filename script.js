document.addEventListener('DOMContentLoaded', () => {
    handelHeader();
    handleMobileHeader();
    handleTabSec();
    loadTabItem();
    UnderlineItemWrapper();
    accordionMenu();
    titleHero();
    tabBtns();
    loadTitleAccelerate();
    LoadAccordionElement();
});

function handelHeader() {
    const headerContainer = document.querySelector('.header-container');
    const headerContainerMobile = document.querySelector('.header-container-mobile');
    window.addEventListener('scroll', () => {
        const scroll = window.pageYOffset;
        if (scroll > 30) {
            headerContainer.classList.add("active-header-container");
            headerContainerMobile.classList.add("active-header-container-mobile");
        } else {
            headerContainer.classList.remove("active-header-container");
            headerContainerMobile.classList.remove("active-header-container-mobile");
        }
    });

    const listItems = document.querySelectorAll(".list-item");
    const anwerListItem = document.querySelector('.anwer-list-item');
    listItems.forEach((item) => {
        const category = item.dataset.category;
        console.log(category);
        const boxShow = document.getElementById(category);
        console.log(boxShow);
        if (!boxShow) {
            return;
        } else {
            boxShow.classList.remove('active-anwer-list-item');
            const itemLeft = item.getBoundingClientRect().left;
            item.addEventListener('mouseenter', (e) => {
                boxShow.style.display = "flex";
                boxShow.classList.add('active-anwer-list-item');
                boxShow.style.left = itemLeft - 50 + "px";
            });

            item.addEventListener('mouseleave', () => {
                boxShow.classList.remove('active-anwer-list-item');
            });
        }
    });
}

function handleTabSec() {
    const tabBtn = document.querySelectorAll('.tab-btn');
    const imgOrVideo = document.querySelectorAll('.img-or-video-content-load-hero-sec');
    const container = document.querySelector('.article-switch-video-btns');
    const containerTabBtn = document.querySelector(".btns-tab-sec");
    const circleBtn = document.querySelector('.circle-btn');
    const containerAboutText = document.querySelector('.container-paragraph-about-tabs');
    const aboutTabText = document.querySelectorAll('.about-tab-text');
    tabBtn.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const tababout = e.target.dataset.tab;
            console.log(tababout);
            const element = container.querySelector("#" + tababout);
            const aboutElement = containerAboutText.querySelector("#" + tababout);
            console.log(element);

            if (element) {
                imgOrVideo.forEach((tab) => {
                    tab.classList.remove('active-video-img');
                });
                element.classList.add('active-video-img');

                tabBtn.forEach((btn) => {
                    btn.classList.remove('active-tab-btn');
                    circleBtn.style.visibility = "hidden";
                });
                e.target.classList.add('active-tab-btn');
                const leftTarget = e.target.getBoundingClientRect().left;
                const containerTabBtnLeft = containerTabBtn.getBoundingClientRect().left;
                console.log(leftTarget);
                circleBtn.style.visibility = "visible";
                circleBtn.style.transform = `translateX(${leftTarget - containerTabBtnLeft}px)`;

                aboutTabText.forEach((text) => {
                    text.classList.remove('active-about-tab-text');
                });
                aboutElement.classList.add("active-about-tab-text");
            }
        });
    });
}

function loadTabItem() {
    const imgAboutTab = document.querySelectorAll('.img-about-tab');
    if (imgAboutTab) {
        const observeImg = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    imgAboutTab.forEach((img) => {
                        img.classList.add('load-img');
                        observeImg.unobserve(img);
                    });
                }
            });
        });
        imgAboutTab.forEach((img) => {
            observeImg.observe(img);
        })
    }
}

function UnderlineItemWrapper() {
    const navigateItemWrapper = document.querySelectorAll('.navigate-item-wrapper');
    underlineItem(navigateItemWrapper);
}

// underline fill items
function underlineItem(Items) {
    Items.forEach((item) => {
        const itemWidth = item.getBoundingClientRect().width;
        let shortRightArrow;
        let RightArrow;
        let underline;
        item.addEventListener('mouseenter', (e) => {
            shortRightArrow = item.querySelector('.bi-arrow-right-short');
            RightArrow = item.querySelector('.bi-arrow-right');
            shortRightArrow.style.display = "none";
            RightArrow.style.display = "flex";
            underline = e.target.nextElementSibling;
            underline.style.width = itemWidth + 'px';
        });
        item.addEventListener('mouseleave', () => {
            underline.style.width = 0 + 'px';
            shortRightArrow.style.display = "flex";
            RightArrow.style.display = "none";
        });
    });
}

function accordionMenu() {
    const accBtn = document.querySelectorAll('.btn-accordion');
    const img = document.querySelector('.img-acc');
    let answerSec;
    accBtn.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const btnId = btn.querySelector('.btn').getAttribute('data-btnId');
            console.log(btnId);
            displayAccImg(btnId, img);
            answerSec = btn.querySelector('.answer-sec');
            console.log(answerSec);
            if (answerSec.style.height) {
                answerSec.style.height = null;
            } else {
                answerSec.style.height = answerSec.scrollHeight + 'px';
                accBtn.forEach((otherBtn) => {
                    if (otherBtn !== btn) {
                        const otherAnswer = otherBtn.querySelector('.answer-sec');
                        otherAnswer.style.height = null;
                    }
                });
            }
        });
    });
    const answerSecToUnderline = document.querySelectorAll('.answer-sec');
    underlineItem(answerSecToUnderline);
}

function displayAccImg(imgId, img) {
    if (imgId == 1) {
        img.setAttribute('src', './img/accordion-1-ce487d44c0bf.webp');
        img.classList.toggle('active-img-acc');
    } else if (imgId == 2) {
        img.setAttribute('src', './img/accordion-2-730955545f07.webp');
        img.classList.toggle('active-img-acc');
    } else if (imgId == 3) {
        img.setAttribute('src', './img/accordion-3-52ca331d22ea.webp');
        img.classList.toggle('active-img-acc');
    } else if (imgId == 4) {
        img.setAttribute('src', './img/accordion-4-a26744b70ff7.webp');
        img.classList.toggle('active-img-acc');
    }
}

function handleMobileHeader() {
    const openListMenu = document.getElementById('open-list-menu');
    const mobileMenu = document.querySelector('.mobile-menu-opened');
    const closeBtn = document.querySelector('.bi-x-lg');
    const menuBtn = document.querySelector('.bi-list');
    openListMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active-mobile-menu-opened');
        if (mobileMenu.classList.contains('active-mobile-menu-opened')) {
            closeBtn.style.display = 'flex';
            menuBtn.style.display = 'none';
        } else {
            closeBtn.style.display = 'none';
            menuBtn.style.display = 'flex';
        }
    });
}

function titleHero() {
    const container = document.querySelector('.info-about-github');
    animateLoad(container, 'load-title-hero');
}

function tabBtns() {
    const container = document.querySelector('.btns-tab-sec');
    animateLoad(container, 'load-tab-btns');
}

function loadTitleAccelerate() {
    const container = document.querySelector('.desc-accelerate');
    animateLoad(container, 'load-title-accelerate');
    const leftSec = document.querySelector('.item-ai-partner');
    animateLoad(leftSec, 'load-title-accelerate');
    const rightSecTop = document.querySelector('.parent-item-doulingo');
    animateLoad(rightSecTop, 'load-sec-right-douling');
    const rightSecBottom = document.querySelector('.parent-item-Gartner');
    animateLoad(rightSecBottom, 'load-sec-right-bottom');
    const infoText = document.querySelector('.desc-accelerate h2');
    animateTypeStyleTitle(infoText);
}

function LoadAccordionElement() {
    const container = document.querySelector('.accordion-menu-buttons');
    animateLoad(container, 'load-title-accelerate');
    const imgsLoad = document.querySelector('.accordion-menu-img');
    animateLoad(imgsLoad, 'load-img-acc');
}

function animateLoad(container, classList) {
    if (container) {
        const observeItem = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    container.classList.add(classList);
                    observeItem.unobserve(container);
                }
            });
        });
        observeItem.observe(container);
    }
}

function animateTypeStyleTitle(textItem) {
    let fullText = textItem.textContent;
    textItem.textContent = "";
    let i = 0;
    function type() {
        if (i < fullText.length) {
            textItem.textContent += fullText.charAt(i);
            i++;
            setTimeout(type, 10);
        }
    }
    type();
}