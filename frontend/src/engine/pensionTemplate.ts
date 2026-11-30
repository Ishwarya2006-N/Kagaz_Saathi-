import rawPensionTemplate from '../../../forms/pension.json';
import type { FormTemplate } from '../types/form';
import { FormTemplateSchema } from './formSchema';

export function getPensionTemplate(): FormTemplate {
  return FormTemplateSchema.parse(rawPensionTemplate);
}
