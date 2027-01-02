import {
  FiArrowRight,
  FiHeadphones,
  FiHeart,
  FiPackage,
  FiSearch,
  FiShield,
  FiShoppingCart,
  FiTruck,
  FiUser,
} from "react-icons/fi";

const icons = {
  arrow: FiArrowRight,
  box: FiPackage,
  cart: FiShoppingCart,
  headset: FiHeadphones,
  heart: FiHeart,
  search: FiSearch,
  shield: FiShield,
  truck: FiTruck,
  user: FiUser,
};

export default function Icon({ name, className = "size-5" }) {
  const Component = icons[name];
  return <Component className={className} aria-hidden="true" />;
}
