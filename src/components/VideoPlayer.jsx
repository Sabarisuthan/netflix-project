import { useEffect, useRef } from 'react';
import { cn } from '../utils/cn';

export const VideoPlayer = ({ src, isBackground = false, className, onEnded, poster, ...props }) => {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            // isBackground logic: Muted + Loop + AutoPlay
            if (isBackground) {
                video.muted = true;
                video.loop = true;
                const playPromise = video.play();
                if (playPromise !== undefined) {
                    playPromise.catch(() => {
                        // Autoplay prevented - common in browsers
                    });
                }
            } else {
                // Active Player logic: Unmuted + No Loop
                video.muted = false;
                video.loop = false;

                // Force play to ensure it starts even if autoPlay prop is finicky
                const playPromise = video.play();
                if (playPromise !== undefined) {
                    playPromise.catch(error => {
                        console.error("Manual playback attempt failed:", error);
                    });
                }
            }
        }
    }, [src, isBackground]);

    return (
        <video
            ref={videoRef}
            src={src}
            poster={poster}
            className={cn(
                "w-full h-full object-cover transition-opacity duration-500",
                className
            )}
            controls={!isBackground}
            playsInline
            onEnded={onEnded}
            onError={(e) => console.error("Video Error:", e.nativeEvent)}
            {...props}
        />
    );
};
