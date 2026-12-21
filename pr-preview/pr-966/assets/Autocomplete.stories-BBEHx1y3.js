import{j as t}from"./iframe-Ck8A6HX2.js";import{C as e}from"./Autocomplete-DXFYJ3y1.js";import{B as i}from"./index-BxPUIkPp.js";import{P as s}from"./index-DW3tuZlg.js";import{T as a}from"./index-Ym31ZQmT.js";import{G as l}from"./index-BY38L2xC.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-CbBSJaAq.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CTBSUbIi.js";import"./index-C9Lk37LX.js";import"./index-viLoH8yL.js";import"./index-MVgG_W0q.js";import"./index-CS72TZ3_.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Di9kDAUc.js";import"./memoTheme-BWeR59qY.js";import"./styled-DhfmUvp6.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-DapuE_e6.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-kjqOP8Uq.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-XHlx008q.js";import"./SelectFocusSourceContext-DKUIWk9w.js";import"./useSlot-Y8JeHAnr.js";import"./mergeSlotProps-DJg9jxAN.js";import"./useForkRef-aEE3WoD_.js";import"./useSlotProps-DnnyyIE9.js";import"./Popover-CUwGVoxl.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-CYaS5XGM.js";import"./useTheme-B_L7pxW8.js";import"./utils-DmAOCkep.js";import"./TransitionGroupContext-Bdb3tNhS.js";import"./useTimeout-CTUA0El3.js";import"./getReactElementRef-BqhwdeVp.js";import"./mergeSlotProps-BV3wBvIY.js";import"./debounce-Be36O1Ab.js";import"./Modal-DMK21mOa.js";import"./useEventCallback-BVhMiPD1.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-COHlsbEm.js";import"./Fade-DMuQn-N0.js";import"./Paper-oqRYs48d.js";import"./List-o3uPzDQi.js";import"./utils-DoM3o7-Q.js";import"./useControlled-BqgD9Bkf.js";import"./createSvgIcon-CUYFey3A.js";import"./OutlinedInput-6_XMQhFj.js";import"./FormHelperText-hm8rFvCa.js";import"./FormControlLabel--HuUm63J.js";import"./Typography-BzHr2_c_.js";import"./Switch-DeU4Rd5Z.js";import"./SwitchBase-DkLmuJE_.js";import"./ButtonBase-DTT-tqm8.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-DViAYTyu.js";import"./RadioGroup-D1IXINvf.js";import"./FormGroup-2n2zXivQ.js";import"./Stack-DnOMQL-S.js";import"./styled-BXO3mcO8.js";import"./Box-C_ehpzQw.js";import"./Divider-ZTdTwltZ.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-BtCM44e8.js";import"./FormControl-bcCqJkjU.js";import"./isMuiElement-Bry5Ykw5.js";import"./Grid-B9LmbPyx.js";import"./useInfiniteQuery-CrBSFbiL.js";import"./suspense-BkY5j4v8.js";import"./useBaseQuery-toZQzMWH.js";import"./index-DuDFrdqc.js";import"./index-Dlzxhcu9.js";import"./___vite-browser-external_commonjs-proxy-CHrKM0li.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-BATjGa3U.js";import"./Close-DheI5qlh.js";import"./usePreviousProps-C_81OnWN.js";import"./Tooltip-CA3rWo6c.js";import"./Chip-DO6X94sG.js";import"./IconButton-5J08Mj8n.js";import"./CircularProgress-D4quAWhU.js";import"./ListSubheader-CwzUV81V.js";import"./Button-CaTIQj5d.js";import"./Container-DpdKrPQ_.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledAutocomplete {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledAutocomplete',
    options: ['Option 1', 'Option 2'],
    rules: {
      required: 'This is required.'
    },
    FieldProps: {
      label: 'Autocomplete Label'
    }
  }
}`,...r.parameters?.docs?.source}}};const Zt=["_ControlledAutoComplete"];export{r as _ControlledAutoComplete,Zt as __namedExportsOrder,Yt as default};
