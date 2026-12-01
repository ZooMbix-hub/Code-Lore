type CreateSectionFieldName = 'sectionName' | 'slug' | 'description';

export type CreateSectionFormState = {
  errors?: Partial<Record<CreateSectionFieldName, string>>;
  success?: boolean;
};
