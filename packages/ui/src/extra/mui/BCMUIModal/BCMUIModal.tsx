import { Modal as MUIModal, ModalProps as MUIModalProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCModalProps = Omit<
// MUIModalProps,
// 'ref' | 'component'
// >;

export const BCMUIModal = ({ ...rest }: MUIModalProps) => <MUIModal {...rest} />;
