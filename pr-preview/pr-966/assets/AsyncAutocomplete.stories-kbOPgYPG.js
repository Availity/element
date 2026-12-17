import{j as p}from"./iframe-8FkEcT6I.js";import{i as n}from"./index-P9h7Zmhl.js";import{Q as a}from"./suspense-CNdr1EJJ.js";import{A as e}from"./AsyncAutocomplete-DYTLu0_I.js";import{Q as s}from"./queryClient-BbAIr12g.js";import"./preload-helper-PPVm8Dsz.js";import"./index-4A2FJzmm.js";import"./___vite-browser-external_commonjs-proxy-CZOPE9LX.js";import"./index-CY8VLdQ2.js";import"./useInfiniteQuery-DTPt6dyd.js";import"./useBaseQuery-B66yz6-z.js";import"./Autocomplete-CZNgK0kN.js";import"./index-BKJ3mAIy.js";import"./index-D42XZoZt.js";import"./index-MVgG_W0q.js";import"./index-c0-xqsqG.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-B9B1nEdz.js";import"./memoTheme-C2F4pzxA.js";import"./styled-BDaoPkeP.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-C3D6_HTH.js";import"./IconButton-C1tab3Jl.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-Bw7kG6CK.js";import"./useTimeout-DwwiMoar.js";import"./TransitionGroupContext-DHwmb3MW.js";import"./useForkRef-Bknt8_UT.js";import"./useEventCallback-DQQJtGv7.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Criw4W4c.js";import"./Tooltip-DKN2D2rF.js";import"./useTheme-BVZYpPN7.js";import"./useSlot-WMbjaIPL.js";import"./mergeSlotProps-Ded430Q7.js";import"./useControlled-B2Pmr-dA.js";import"./getReactElementRef-DgKOj6Ws.js";import"./Portal-GCbVdyyR.js";import"./utils-KwPREdjo.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BFl85qxR.js";import"./Button-BJZMwRMs.js";import"./index-ziW4p0Ih.js";import"./Box-Cta2HApz.js";import"./Grid-VARx5U3o.js";import"./isMuiElement-D2ZM5MvW.js";import"./styled-WYZz314j.js";import"./Stack-XJHtI-zf.js";import"./Container-BY1_CIf8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-Cwb6t2yW.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DpOWKDro.js";import"./Select-tvYHC6wC.js";import"./SelectFocusSourceContext-CH-Ww0vm.js";import"./Popover-J7K0b-xg.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-DKwjCwS7.js";import"./debounce-Be36O1Ab.js";import"./Modal-B7rq_Fpd.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-C01_D4po.js";import"./Fade-jlgom09a.js";import"./Paper-DHzHN04T.js";import"./List-D27I8x02.js";import"./utils-DoM3o7-Q.js";import"./createSvgIcon-D8Guzyzh.js";import"./OutlinedInput-BjGP-Xra.js";import"./FormHelperText-BeW9yLYe.js";import"./FormControlLabel-N8zOGGAi.js";import"./Typography-D2aM746T.js";import"./Switch-6YNoFV6t.js";import"./SwitchBase-BzftUbGZ.js";import"./Radio-C3ztVVU7.js";import"./RadioGroup-Djq15siS.js";import"./FormGroup-CIUamxwX.js";import"./Divider-DmuAAuDs.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-EZETHD_G.js";import"./FormControl-BFx8c1QM.js";import"./Autocomplete-U3qaWabk.js";import"./Close-DiEHqRiz.js";import"./usePreviousProps-CSgD5CR7.js";import"./Chip-CygQyH3-.js";import"./ListSubheader-DcP9nqd7.js";const Nt={title:"Form Components/Uncontrolled Fields/AsyncAutocomplete",component:e,tags:["autodocs"],args:{id:"example"}},l=new n({name:"example"}),c=async(t,o)=>{const r=await l.post({offset:t,limit:o},{params:{}});return{totalCount:r.data.totalCount,offset:t,limit:o,options:r.data.options,count:r.data.count}},d=async(t,o)=>{const{options:r,totalCount:m}=await c(t,o);return{options:r,hasMore:t+o<m,offset:t}},u=new s({defaultOptions:{queries:{refetchOnWindowFocus:!1}}}),i={render:t=>p.jsx(a,{client:u,children:p.jsx(e,{...t})}),decorators:[],parameters:{controls:{exclude:/loading(?!Text)|options/}},args:{FieldProps:{label:"Async Select",helperText:"Helper Text",fullWidth:!1},getOptionLabel:t=>t.label,loadOptions:d,limit:10,queryKey:"example"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => {
    return <QueryClientProvider client={client}>
        <AsyncAutocomplete {...args} />
      </QueryClientProvider>;
  },
  decorators: [],
  parameters: {
    controls: {
      exclude: /loading(?!Text)|options/
    }
  },
  args: {
    FieldProps: {
      label: 'Async Select',
      helperText: 'Helper Text',
      fullWidth: false
    },
    getOptionLabel: (val: Option) => val.label,
    loadOptions,
    limit: 10,
    queryKey: 'example'
  }
}`,...i.parameters?.docs?.source}}};const Vt=["_Async"];export{i as _Async,Vt as __namedExportsOrder,Nt as default};
