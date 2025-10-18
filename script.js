const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function firstPageAnim() {
    var t1 = gsap.timeline();
    t1.from(".navbar", {
        y: 10,
        opacity: 0,
        duration: 2,
        ease: Expo.easeInOut
    })
        .to(".boundingElem", {
            y: 0,
            duration: 2,
            delay: -1,
            stagger: .2,
            ease: Expo.easeInOut
        })
        .from(".lastHeading", {
            y: -10,
            duration: 1.5,
            opacity: 0,
            stagger: .2,
            delay: -1,
            ease: Expo.easeInOut
        })
}
firstPageAnim();


function circleChaptaKaro() {
    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;

    window.addEventListener('mousemove', function (dets) {
        var xdiff = dets.clientX - xprev;
        var ydiff = dets.clientY - yprev;

        xprev = dets.clientX;
        yprev = dets.clientY;

        xscale = gsap.utils.clamp(.8, 1.2, xdiff);
        yscale = gsap.utils.clamp(.8, 1.2, ydiff);

        circleMouseFollow(xscale, yscale);
    });
}
circleChaptaKaro();

function circleMouseFollow(xscale, yscale) {
    window.addEventListener("mousemove", function (dets) {
        document.querySelector(
            "#cursor"
        ).style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`;
    });
}
circleMouseFollow();




document.querySelectorAll(".element").forEach(function (element) {
    let prevX = 0; // store previous mouse X position
    element.addEventListener("mousemove", function (dets) {
        let diff = dets.clientY - element.getBoundingClientRect().top;
        let diffrot = dets.clientX - prevX;
        prevX = dets.clientX; // update for next frame

        gsap.to(element.querySelector("img"), {
            opacity: 1,
            ease: "power3",
            top: diff,
            left: dets.clientX,
            rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
            duration: 0.5
        });
    });

    element.addEventListener("mouseleave", function () {
        gsap.to(element.querySelector("img"), {
            opacity: 0,
            ease: "power3",
            duration: 0.5
        });
    });
});
 