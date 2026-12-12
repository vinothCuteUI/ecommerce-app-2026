import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
    ChevronRight,
    Heart,
    LayersArrowUp,
    Menu,
    ShoppingCart,
    UserRound,
    X,
    type LucideIcon,
} from 'lucide-react'
import SearchBox from '../../components/searchbar/Index'
import UserLog from '../../components/userLog/Index'
import Logo from '../../assets/images/logo.png'

interface NavItem {
    label: string
    to: string
}

interface AccountItem extends NavItem {
    icon: LucideIcon
}

const NAV_ITEMS: NavItem[] = [
    { label: 'Men', to: '/product-list' },
    { label: 'Women', to: '/dashboard' },
    { label: 'Kids', to: '/dashboard' },
]

const ACCOUNT_ITEMS: AccountItem[] = [
    { label: 'Profile', to: '/profile', icon: UserRound },
    { label: 'Wishlist', to: '/wishlist', icon: Heart },
    { label: 'Orders', to: '/orders', icon: LayersArrowUp },
    { label: 'Cart', to: '/cart', icon: ShoppingCart },
]

const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'active-class' : 'normal-class'

/** Slide-in navigation for screens below `lg`. */
const MobileDrawer: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
    const closeRef = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        if (!open) return
        // Lock page scroll and move focus into the drawer while it is open.
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        closeRef.current?.focus()

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', onKey)
        return () => {
            document.body.style.overflow = prevOverflow
            window.removeEventListener('keydown', onKey)
        }
    }, [open, onClose])

    return (
        // `inert` keeps the hidden drawer out of tab order and screen readers.
        <div className='lg:hidden' inert={!open}>
            {/* Backdrop */}
            <div
                onClick={onClose}
                aria-hidden='true'
                className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
                    open ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
            />

            {/* Panel */}
            <aside
                id='mobile-nav'
                role='dialog'
                aria-modal='true'
                aria-label='Menu'
                className={`fixed inset-y-0 left-0 z-50 flex w-[82%] max-w-80 flex-col bg-white shadow-xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    open ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className='flex items-center justify-between border-b border-gray-200 px-4 py-3'>
                    <Link to='/' onClick={onClose}>
                        <img src={Logo} alt='Home' className='w-32' />
                    </Link>
                    <button
                        ref={closeRef}
                        type='button'
                        onClick={onClose}
                        aria-label='Close menu'
                        className='flex h-9 w-9 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100'
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className='flex-1 overflow-y-auto'>
                    <p className='px-5 pt-5 pb-2 text-eyebrow text-gray-500'>Shop</p>
                    <nav aria-label='Categories'>
                        <ul>
                            {NAV_ITEMS.map((item) => (
                                <li key={item.label}>
                                    <NavLink
                                        to={item.to}
                                        onClick={onClose}
                                        className={({ isActive }) =>
                                            `flex items-center justify-between px-5 py-3.5 text-sm font-semibold uppercase tracking-wide ${
                                                isActive ? 'text-(--primary-text)' : 'text-gray-900'
                                            } hover:bg-gray-50`
                                        }
                                    >
                                        {item.label}
                                        <ChevronRight size={16} className='text-gray-400' />
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <p className='mt-2 border-t border-gray-100 px-5 pt-5 pb-2 text-eyebrow text-gray-500'>
                        My Account
                    </p>
                    <ul>
                        {ACCOUNT_ITEMS.map(({ label, to, icon: Icon }) => (
                            <li key={label}>
                                <NavLink
                                    to={to}
                                    onClick={onClose}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-5 py-3 text-sm ${
                                            isActive ? 'text-(--primary-text) font-semibold' : 'text-gray-700'
                                        } hover:bg-gray-50`
                                    }
                                >
                                    <Icon size={18} className='text-gray-500' />
                                    {label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>
        </div>
    )
}

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const menuButtonRef = useRef<HTMLButtonElement>(null)

    const closeMenu = useCallback(() => {
        setMenuOpen(false)
        // Return focus to the button that opened the drawer.
        menuButtonRef.current?.focus()
    }, [])

    return (
        <header className='sticky top-0 z-30 border-b border-gray-200 bg-white py-3'>
            <div className='container flex items-center gap-2 px-4 sm:px-6 lg:px-10'>
                {/* Hamburger (mobile/tablet only) */}
                <button
                    ref={menuButtonRef}
                    type='button'
                    onClick={() => setMenuOpen(true)}
                    aria-label='Open menu'
                    aria-expanded={menuOpen}
                    aria-controls='mobile-nav'
                    className='-ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-gray-800 hover:bg-gray-100 lg:hidden'
                >
                    <Menu size={22} />
                </button>

                <div className='shrink-0 lg:w-60'>
                    <NavLink to='/'>
                        <img src={Logo} alt='Logo' className='w-32 sm:w-40 lg:w-60' />
                    </NavLink>
                </div>

                {/* Desktop nav */}
                <nav className='hidden grow items-center gap-2 *:text-xs *:uppercase *:leading-none lg:flex'>
                    {NAV_ITEMS.map((item) => (
                        <NavLink key={item.label} to={item.to} className={navClass}>
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Desktop search + account */}
                <div className='hidden w-75 lg:block'>
                    <SearchBox placeholder='Search...' />
                </div>
                <div className='hidden lg:block'>
                    <UserLog />
                </div>

                {/* Mobile quick actions */}
                <div className='ml-auto flex items-center gap-1 lg:hidden'>
                    <Link
                        to='/wishlist'
                        aria-label='Wishlist'
                        className='flex h-10 w-10 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100'
                    >
                        <Heart size={20} />
                    </Link>
                    <Link
                        to='/cart'
                        aria-label='Cart'
                        className='flex h-10 w-10 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100'
                    >
                        <ShoppingCart size={20} />
                    </Link>
                </div>
            </div>

            {/* Mobile search on its own row */}
            <div className='container mt-3 px-4 sm:px-6 lg:hidden'>
                <SearchBox placeholder='Search for products, brands and more' />
            </div>

            <MobileDrawer open={menuOpen} onClose={closeMenu} />
        </header>
    )
}

export default Header
