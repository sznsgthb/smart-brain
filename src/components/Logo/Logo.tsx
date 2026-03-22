import { useEffect, useRef } from "react";
import './Logo.css';
import brain from '/neural-brain.svg';

const Logo = () => {
    const logoRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
            const logo = logoRef.current;
            if (!logo) return;

            const handleMouseEnter = () => {
                logo.classList.add("hovered");
            };

            const handleMouseLeave = () => {
                setTimeout(() => {
                logo.classList.remove("hovered");
                }, 4000); 
            };

            logo.addEventListener("mouseenter", handleMouseEnter);
            logo.addEventListener("mouseleave", handleMouseLeave);

            return () => {
                logo.removeEventListener("mouseenter", handleMouseEnter);
                logo.removeEventListener("mouseleave", handleMouseLeave);
            };
        }, []);
    

    return (
        <>
            <img ref={logoRef} className='logo-image' src={brain} alt='logo' id="brainLogo"/>
        </>
    );
}

export default Logo;