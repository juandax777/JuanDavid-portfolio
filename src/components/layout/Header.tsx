import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiSun } from 'react-icons/fi';
import { BsMoonFill } from 'react-icons/bs';

const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
    const { pathname } = useLocation();
    const homeAnchor = (href: string) => pathname === '/' ? href : `/${href}`;

    const toggleTheme = () => {
        const next = !isDark;
        setIsDark(next);
        document.documentElement.classList.toggle('dark', next);
        const theme = next ? 'dark' : 'light';
        document.documentElement.dataset.theme = theme;
        try { localStorage.setItem('portfolio-theme', theme); } catch { /* Storage can be unavailable. */ }
    };

    const navLinks = [
        { label: 'Inicio', href: '#' },
        { label: 'Sobre Mí', href: '#about' },
        { label: 'Experiencia', href: '#experience' },
        { label: 'Proyectos', href: '#projects' },
        { label: 'Habilidades', href: '#skills' },
        { label: 'Contacto', href: '#contact' },
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-50 bg-white dark:bg-slate-950 portfolio-header"
        >
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <motion.div
                        className="flex items-center gap-2 font-bold text-xl"
                    >
                        <div className="w-10 h-10 rounded-full portfolio-surface flex items-center justify-center text-white font-bold">
                            JR
                        </div>
                        <span className="gradient-text">
                            Juan Rozo
                        </span>
                    </motion.div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-5">
                        {navLinks.map((link) => (
                            <motion.a
                                key={link.label}
                                href={homeAnchor(link.href)}
                                whileHover={{ scale: 1.05, color: '#3b82f6' }}
                                className="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors font-medium"
                            >
                                {link.label}
                            </motion.a>
                        ))}
                    </nav>

                    {/* Right Actions */}
                    <div className="flex items-center gap-4">
                        {/* Theme Toggle */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={toggleTheme}
                            aria-label={isDark ? "Activar tema claro" : "Activar tema oscuro"}
                            className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-slate-900 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
                        >
                            {isDark ? <FiSun className="w-5 h-5" /> : <BsMoonFill className="w-5 h-5" />}
                        </motion.button>

                        {/* Contact Button */}
                        <motion.a
                            href={homeAnchor("#contact")}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="hidden sm:block btn-primary px-6 py-2 text-sm"
                        >
                            Contacto
                        </motion.a>

                        {/* Mobile Menu Button */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                            aria-expanded={isOpen}
                            className="lg:hidden p-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300"
                        >
                            {isOpen ? (
                                <FiX className="w-6 h-6" />
                            ) : (
                                <FiMenu className="w-6 h-6" />
                            )}
                        </motion.button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <motion.nav
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="lg:hidden mt-4 py-4 border-t border-gray-200 dark:border-slate-800"
                    >
                        <div className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <motion.a
                                    key={link.label}
                                    href={homeAnchor(link.href)}
                                    onClick={() => setIsOpen(false)}
                                    className="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors font-medium py-2"
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                            <motion.a
                                href={homeAnchor("#contact")}
                                onClick={() => setIsOpen(false)}
                                className="btn-primary py-2 text-center text-sm"
                            >
                                Contacto
                            </motion.a>
                        </div>
                    </motion.nav>
                )}
            </div>
        </motion.header>
    );
};

export default Header;