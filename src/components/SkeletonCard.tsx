export function SkeletonCard () {
    return (
        <div className='w-1/3 min-h-45 rounded-sm dark:bg-surface-dark/50 bg-surface/50 px-4 py-2 relative animate-pulse'>
          <div className='mb-6 space-y-2'>
            <div className='dark:bg-muted-dark/10 bg-muted/10 w-3/4 h-3.5 mt-1 rounded-sm'></div>
            <div className='dark:bg-muted-dark/10 bg-muted/10 w-3/4 h-3.5 mt-1 rounded-sm'></div>
          </div>
            <div className='absolute right-3 top-3 size-4 rounded-sm dark:bg-muted-dark/10 bg-muted/10 '></div>
          <div className='space-y-2'>
            <div className='h-3 w-10/12 rounded-sm dark:bg-muted-dark/10 bg-muted/10'></div>
            <div className='h-3 w-3/4 rounded-sm dark:bg-muted-dark/10 bg-muted/10'></div>
            <div className='h-3 w-2/3 rounded-sm dark:bg-muted-dark/10 bg-muted/10'></div>
            <div className='h-3 w-1/3 rounded-sm dark:bg-muted-dark/10 bg-muted/10'></div>
          </div>
        </div>
    )
}