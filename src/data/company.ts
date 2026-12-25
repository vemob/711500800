export const company = {
  name: 'CargaTaxi',
  number: '711500800',
  base: 'Santiago de la Ribera',
  legalName: '',
  taxId: '',
  address: '',
  email: '',
  registration: '',
  vehicleSpecs: [] as string[],
};
const digits = '34' + company.number;
export const tel = 'tel:+' + digits;
export const whatsapp = 'https://wa.me/' + digits;
