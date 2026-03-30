import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router';
import { ShoppingBag, CreditCard, Truck, CheckCircle, Lock } from 'lucide-react';

export function Checkout() {
  const { items, getSubtotal, getShipping, getTotal, getDiscount, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [formData, setFormData] = useState({
    // Osobní údaje
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    
    // Doručovací adresa
    street: '',
    city: '',
    zip: '',
    country: 'Česká republika',
    
    // Poznámka
    note: '',
    
    // Doprava a platba
    shipping: 'ppl',
    payment: 'card',
  });

  const [orderNumber, setOrderNumber] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate order number
    const orderNum = `MP${Date.now().toString().slice(-8)}`;
    setOrderNumber(orderNum);
    
    // Clear cart and show success
    clearCart();
    setStep('success');
  };

  if (items.length === 0 && step !== 'success') {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">Váš košík je prázdný</h1>
          <p className="text-gray-600 mb-8">Přidejte produkty do košíku a vraťte se sem pro dokončení objednávky.</p>
          <Link
            to="/"
            className="inline-block bg-[#E91E63] text-white px-8 py-3 rounded-full hover:bg-[#C2185B] transition font-semibold"
          >
            Pokračovat v nákupu
          </Link>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4 text-gray-900">Objednávka dokončena!</h1>
            <p className="text-xl text-gray-600 mb-2">Děkujeme za vaši objednávku</p>
            <p className="text-2xl font-bold text-[#E91E63] mb-8">#{orderNumber}</p>
            
            <div className="bg-[#FCE4EC] rounded-lg p-6 mb-8 text-left">
              <h2 className="font-bold text-lg mb-4">Co bude dál?</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#E91E63] mt-0.5 flex-shrink-0" />
                  <span>Na email <strong>{formData.email}</strong> jsme vám poslali potvrzení objednávky</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#E91E63] mt-0.5 flex-shrink-0" />
                  <span>Vaši objednávku připravíme do 1-3 pracovních dnů</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#E91E63] mt-0.5 flex-shrink-0" />
                  <span>O odeslání vás budeme informovat emailem s tracking číslem</span>
                </li>
              </ul>
            </div>

            <div className="flex gap-4 justify-center">
              <Link
                to="/"
                className="bg-[#E91E63] text-white px-8 py-3 rounded-full hover:bg-[#C2185B] transition font-semibold"
              >
                Zpět na hlavní stránku
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className={`flex items-center gap-2 ${step === 'details' ? 'text-[#E91E63]' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'details' ? 'bg-[#E91E63] text-white' : 'bg-gray-300 text-white'}`}>
                1
              </div>
              <span className="font-semibold hidden sm:inline">Doručení</span>
            </div>
            
            <div className="w-12 sm:w-24 h-1 bg-gray-300"></div>
            
            <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-[#E91E63]' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'payment' ? 'bg-[#E91E63] text-white' : 'bg-gray-300 text-white'}`}>
                2
              </div>
              <span className="font-semibold hidden sm:inline">Platba</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            {step === 'details' && (
              <form onSubmit={handleSubmitDetails} className="bg-white rounded-lg shadow-lg p-6 space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Doručovací údaje</h2>
                
                {/* Osobní údaje */}
                <div>
                  <h3 className="font-bold text-lg mb-4">Kontaktní informace</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Jméno *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Příjmení *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Telefon *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Adresa */}
                <div>
                  <h3 className="font-bold text-lg mb-4">Doručovací adresa</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Ulice a číslo popisné *</label>
                      <input
                        type="text"
                        name="street"
                        value={formData.street}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent"
                      />
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Město *</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">PSČ *</label>
                        <input
                          type="text"
                          name="zip"
                          value={formData.zip}
                          onChange={handleInputChange}
                          required
                          pattern="[0-9]{3}\s?[0-9]{2}"
                          placeholder="123 45"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Země *</label>
                        <select
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent"
                        >
                          <option>Česká republika</option>
                          <option>Slovensko</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Doprava */}
                <div>
                  <h3 className="font-bold text-lg mb-4">Způsob dopravy</h3>
                  <div className="space-y-3">
                    <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#E91E63] transition">
                      <input
                        type="radio"
                        name="shipping"
                        value="ppl"
                        checked={formData.shipping === 'ppl'}
                        onChange={handleInputChange}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 font-semibold mb-1">
                          <Truck className="w-5 h-5 text-[#E91E63]" />
                          PPL - Doručení na adresu
                        </div>
                        <p className="text-sm text-gray-600">1-3 pracovní dny</p>
                      </div>
                      <span className="font-bold">{getSubtotal() >= 500 ? 'ZDARMA' : '79 Kč'}</span>
                    </label>
                    
                    <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#E91E63] transition">
                      <input
                        type="radio"
                        name="shipping"
                        value="zasilkovna"
                        checked={formData.shipping === 'zasilkovna'}
                        onChange={handleInputChange}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 font-semibold mb-1">
                          <Truck className="w-5 h-5 text-[#E91E63]" />
                          Zásilkovna - Výdejní místo
                        </div>
                        <p className="text-sm text-gray-600">2-4 pracovní dny</p>
                      </div>
                      <span className="font-bold">59 Kč</span>
                    </label>

                    <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#E91E63] transition">
                      <input
                        type="radio"
                        name="shipping"
                        value="osobni"
                        checked={formData.shipping === 'osobni'}
                        onChange={handleInputChange}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 font-semibold mb-1">
                          <Truck className="w-5 h-5 text-[#E91E63]" />
                          Osobní odběr
                        </div>
                        <p className="text-sm text-gray-600">Praha - Vinohrady</p>
                      </div>
                      <span className="font-bold">ZDARMA</span>
                    </label>
                  </div>
                </div>

                {/* Poznámka */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Poznámka k objednávce (volitelné)</label>
                  <textarea
                    name="note"
                    value={formData.note}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Např. pokyny k doručení..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#E91E63] text-white px-8 py-4 rounded-full hover:bg-[#C2185B] transition font-semibold text-lg"
                >
                  Pokračovat k platbě
                </button>
              </form>
            )}

            {step === 'payment' && (
              <form onSubmit={handleSubmitPayment} className="bg-white rounded-lg shadow-lg p-6 space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">Způsob platby</h2>
                  <button
                    type="button"
                    onClick={() => setStep('details')}
                    className="text-[#E91E63] hover:underline"
                  >
                    ← Zpět
                  </button>
                </div>

                <div className="space-y-3">
                  <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#E91E63] transition">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={formData.payment === 'card'}
                      onChange={handleInputChange}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 font-semibold mb-1">
                        <CreditCard className="w-5 h-5 text-[#E91E63]" />
                        Platební karta
                      </div>
                      <p className="text-sm text-gray-600">Visa, MasterCard, Apple Pay, Google Pay</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Lock className="w-4 h-4 text-green-600" />
                        <span className="text-xs text-green-600">Zabezpečená platba</span>
                      </div>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#E91E63] transition">
                    <input
                      type="radio"
                      name="payment"
                      value="bank"
                      checked={formData.payment === 'bank'}
                      onChange={handleInputChange}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 font-semibold mb-1">
                        <CreditCard className="w-5 h-5 text-[#E91E63]" />
                        Bankovní převod
                      </div>
                      <p className="text-sm text-gray-600">Zašleme vám platební instrukce</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#E91E63] transition">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={formData.payment === 'cod'}
                      onChange={handleInputChange}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 font-semibold mb-1">
                        <CreditCard className="w-5 h-5 text-[#E91E63]" />
                        Dobírka
                      </div>
                      <p className="text-sm text-gray-600">Platba při převzetí (+30 Kč)</p>
                    </div>
                  </label>
                </div>

                {/* Terms */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">
                      Souhlasím s <a href="#" className="text-[#E91E63] hover:underline">obchodními podmínkami</a> a{' '}
                      <a href="#" className="text-[#E91E63] hover:underline">zpracováním osobních údajů</a> *
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#E91E63] text-white px-8 py-4 rounded-full hover:bg-[#C2185B] transition font-semibold text-lg flex items-center justify-center gap-2"
                >
                  <Lock className="w-5 h-5" />
                  Dokončit objednávku
                </button>
              </form>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
              <h3 className="text-xl font-bold mb-4">Souhrn objednávky</h3>
              
              {/* Items */}
              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="relative">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <span className="absolute -top-2 -right-2 bg-[#E91E63] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900 line-clamp-2">{item.product.name}</p>
                      <p className="text-sm text-[#E91E63] font-bold">{item.product.price * item.quantity} Kč</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price breakdown */}
              <div className="space-y-2 border-t pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Mezisoučet</span>
                  <span>{getSubtotal()} Kč</span>
                </div>
                
                {getDiscount() > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Sleva</span>
                    <span>-{getDiscount()} Kč</span>
                  </div>
                )}
                
                <div className="flex justify-between text-gray-600">
                  <span>Doprava</span>
                  <span>
                    {formData.shipping === 'osobni' 
                      ? 'ZDARMA' 
                      : formData.shipping === 'zasilkovna'
                      ? '59 Kč'
                      : getShipping() === 0 
                      ? 'ZDARMA' 
                      : `${getShipping()} Kč`}
                  </span>
                </div>
                
                {formData.payment === 'cod' && (
                  <div className="flex justify-between text-gray-600">
                    <span>Dobírka</span>
                    <span>30 Kč</span>
                  </div>
                )}
                
                <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t">
                  <span>Celkem</span>
                  <span className="text-[#E91E63]">
                    {getTotal() + 
                      (formData.shipping === 'zasilkovna' && getSubtotal() < 500 ? 59 - getShipping() : 0) +
                      (formData.shipping === 'osobni' ? -getShipping() : 0) +
                      (formData.payment === 'cod' ? 30 : 0)} Kč
                  </span>
                </div>
              </div>

              {/* Trust badges */}
              <div className="mt-6 pt-6 border-t space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Lock className="w-4 h-4 text-green-600" />
                  <span>Zabezpečená platba</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Truck className="w-4 h-4 text-green-600" />
                  <span>Doprava zdarma nad 500 Kč</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>14 dní na vrácení zboží</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
