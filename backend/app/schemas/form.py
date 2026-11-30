from pydantic import BaseModel, ConfigDict, Field


class LocalizedText(BaseModel):
    """Localized strings across the four supported Indian languages."""

    model_config = ConfigDict(populate_by_name=True)

    ta_IN: str = Field(alias="ta-IN")
    kn_IN: str = Field(alias="kn-IN")
    hi_IN: str = Field(alias="hi-IN")
    en_IN: str = Field(alias="en-IN")


class FormFieldValidation(BaseModel):
    """Optional field validation metadata."""

    minLength: int | None = None
    maxLength: int | None = None
    pattern: str | None = None
    minAgeYears: int | None = None


class FormFieldOption(BaseModel):
    """Select option with localized labels."""

    value: str
    label: LocalizedText
    synonyms: list[str] | None = None


class FormFieldDefinition(BaseModel):
    """Single form field schema."""

    id: str
    order: int
    type: str
    required: bool
    sensitive: bool
    labels: LocalizedText
    prompts: LocalizedText
    validation: FormFieldValidation | None = None
    options: list[FormFieldOption] | None = None


class FormTemplate(BaseModel):
    """Government form template structure."""

    id: str
    version: str
    title: LocalizedText
    description: LocalizedText
    supportedLanguages: list[str]
    fields: list[FormFieldDefinition]
