type AppConfig = {
    pageLoaderConfig: {
        // 강제 로딩
        forceInitialPhase: boolean;
        // 시작 단계
        initialPhase: 'loading' | 'intro' | 'fadeOut';

        // 타이머
        loadingTimeMs: number;
        introTimeMs: number;
        fadeOutTimeMs: number;
    };
};

export const appConfig: AppConfig = {
    pageLoaderConfig: {
        // 시작 단계 강제 지정 [ 기본값: false ]
        forceInitialPhase: true,
        // 시작 단계 [ 기본값: 'loading' ]
        initialPhase: 'loading',

        // 타이머
        loadingTimeMs: 3000,
        introTimeMs: 3000,
        fadeOutTimeMs: 3000,
    },
};
