import { useEffect } from 'react';

type UseCloseOnOutsideClickOrEsc = {
	isOpen: boolean;
	onClose: () => void;
	rootRef: React.RefObject<HTMLElement>;
};

export const useCloseOnOutsideClickOrEsc = ({
	isOpen,
	rootRef,
	onClose,
}: UseCloseOnOutsideClickOrEsc) => {
	useEffect(() => {
		if (!isOpen) return; // Останавливаем действие эффекта, если закрыто

		const handleClick = (event: MouseEvent) => {
			const { target } = event;
			// Если кликнули элемент, который является узлом DOM и он НЕ находится внутри нашего ref элемента
			if (target instanceof Node && !rootRef.current?.contains(target)) {
				onClose();
			}
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				onClose();
			}
		};

		window.addEventListener('mousedown', handleClick);
		window.addEventListener('keydown', handleKeyDown);

		return () => {
			window.removeEventListener('mousedown', handleClick);
			window.removeEventListener('keydown', handleKeyDown);
		};
	}, [isOpen, onClose, rootRef]);
};