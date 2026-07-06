import {
  Utensils,
  ShoppingBag,
  Home,
  Car,
  Film,
  Zap,
  Heart,
  Tag,
  Briefcase,
  Laptop,
  TrendingUp,
  Gift,
  PlusCircle,
  DollarSign,
  TrendingDown,
  Plus,
  Trash2,
  Search,
  Sparkles,
  Filter,
  Settings,
  AlertTriangle,
  Check,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  PiggyBank,
  FileText,
  X,
  ChevronDown,
  ChevronUp,
  Info,
  Percent,
  Edit3,
} from 'lucide-react';

interface CategoryIconProps {
  name: string;
  className?: string;
}

export function CategoryIcon({ name, className = 'w-4 h-4' }: CategoryIconProps) {
  switch (name) {
    case 'Utensils':
      return <Utensils className={className} />;
    case 'ShoppingBag':
      return <ShoppingBag className={className} />;
    case 'Home':
      return <Home className={className} />;
    case 'Car':
      return <Car className={className} />;
    case 'Film':
      return <Film className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    case 'Heart':
      return <Heart className={className} />;
    case 'Tag':
      return <Tag className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    case 'Laptop':
      return <Laptop className={className} />;
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'Gift':
      return <Gift className={className} />;
    case 'PlusCircle':
      return <PlusCircle className={className} />;
    case 'DollarSign':
      return <DollarSign className={className} />;
    case 'TrendingDown':
      return <TrendingDown className={className} />;
    case 'Plus':
      return <Plus className={className} />;
    case 'Trash2':
      return <Trash2 className={className} />;
    case 'Search':
      return <Search className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Filter':
      return <Filter className={className} />;
    case 'Settings':
      return <Settings className={className} />;
    case 'AlertTriangle':
      return <AlertTriangle className={className} />;
    case 'Check':
      return <Check className={className} />;
    case 'Calendar':
      return <Calendar className={className} />;
    case 'ArrowUpRight':
      return <ArrowUpRight className={className} />;
    case 'ArrowDownRight':
      return <ArrowDownRight className={className} />;
    case 'PiggyBank':
      return <PiggyBank className={className} />;
    case 'FileText':
      return <FileText className={className} />;
    case 'X':
      return <X className={className} />;
    case 'ChevronDown':
      return <ChevronDown className={className} />;
    case 'ChevronUp':
      return <ChevronUp className={className} />;
    case 'Info':
      return <Info className={className} />;
    case 'Percent':
      return <Percent className={className} />;
    case 'Edit3':
      return <Edit3 className={className} />;
    default:
      return <Tag className={className} />;
  }
}
