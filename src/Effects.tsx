import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const { sourceId } = props;
    const [message, setMessage] = useState<number | null>(null);

    useEffect(() => {
        setMessage(null);

        const callback = (newMessage: number) => {
            setMessage(newMessage);
        };

        subscribe(sourceId, callback);

        return () => {
            unsubscribe(sourceId, callback);
        };
    }, [sourceId]);

    return (
        <div>
            {sourceId}: {message === null ? -1 : message}
        </div>
    );
}
